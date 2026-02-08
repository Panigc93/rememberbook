import React, { useState, useEffect } from 'react';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { StyleSheet, Alert, Linking, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

// Intentar importar BarCodeScanner, puede fallar en Bridgeless mode
let BarCodeScanner: any = null;
try {
  BarCodeScanner = require('expo-barcode-scanner').BarCodeScanner;
} catch (error) {
  console.warn('BarCodeScanner no disponible:', error);
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const QRScannerScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [hasPermission, setHasPermission] = useState<boolean | null>(false);
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const licenseService = new LicenseService();

  useEffect(() => {
    (async () => {
      if (!BarCodeScanner) {
        console.warn('BarCodeScanner no disponible (Bridgeless mode o web)');
        setHasPermission(false);
        return;
      }
      
      try {
        const { status } = await BarCodeScanner.requestPermissionsAsync();
        setHasPermission(status === 'granted');
      } catch (error) {
        console.error('Error solicitando permisos:', error);
        setHasPermission(false);
      }
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned || isProcessing) return;

    setScanned(true);
    setIsProcessing(true);

    const result = await licenseService.unlockWithQR(data);

    if (result.success) {
      Alert.alert('¡Éxito!', result.message, [
        {
          text: 'Continuar',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Main' }],
            });
          },
        },
      ]);
    } else {
      Alert.alert('Error', result.message, [
        {
          text: 'Reintentar',
          onPress: () => {
            setScanned(false);
            setIsProcessing(false);
          },
        },
      ]);
    }
  };

  const handleStartTrial = async () => {
    setIsProcessing(true);
    const result = await licenseService.startTrial();
    setIsProcessing(false);

    if (result.success) {
      Alert.alert('¡Bienvenido!', result.message, [
        {
          text: 'Empezar',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Main' }],
            });
          },
        },
      ]);
    } else {
      Alert.alert('Error', result.message);
    }
  };

  const handleTestQRCode = async () => {
    // Simular escaneo de QR válido para pruebas
    await handleBarCodeScanned({ data: 'TELLMYHISTORY-2026-BOOK-001' });
  };

  if (hasPermission === null) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Solicitando permiso de cámara...</ThemedText>
      </ThemedView>
    );
  }

  if (hasPermission === false) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText size="lg" weight="bold" style={styles.title}>
          Permiso de cámara requerido
        </ThemedText>
        <ThemedText variant="secondary" style={styles.text}>
          Para escanear el código QR del libro, necesitas otorgar permiso de cámara.
        </ThemedText>
        <ThemedButton
          title="Abrir configuración"
          onPress={() => Linking.openSettings()}
          style={styles.button}
        />
        <ThemedButton
          title="Escanear más tarde"
          variant="outline"
          onPress={handleStartTrial}
          loading={isProcessing}
          style={styles.button}
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText size="xl" weight="bold" style={styles.title}>
          Escanea el código QR
        </ThemedText>
        <ThemedText variant="secondary" style={styles.subtitle}>
          Encuentra el código en la parte posterior de tu libro
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.scannerContainer}>
        {BarCodeScanner && hasPermission ? (
          <>
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={StyleSheet.absoluteFillObject}
            />
            {scanned && (
              <ThemedView style={styles.overlay}>
                <MaterialCommunityIcons name="loading" size={48} color="white" />
                <ThemedText size="lg" weight="bold" style={{ color: 'white', marginTop: 16 }}>
                  Procesando...
                </ThemedText>
              </ThemedView>
            )}
          </>
        ) : (
          <ThemedView style={styles.placeholderScanner}>
            <MaterialCommunityIcons name="camera-off" size={64} color="rgba(0,0,0,0.3)" />
            <ThemedText variant="secondary" style={styles.placeholderText}>
              Cámara QR no disponible en Expo Go
            </ThemedText>
            <ThemedText variant="secondary" style={styles.placeholderText}>
              Requiere build nativo. Usa el botón de abajo para trial.
            </ThemedText>
          </ThemedView>
        )}
      </ThemedView>

      <ThemedView style={styles.footer}>
        <ThemedButton
          title="🧪 Probar con código de prueba"
          onPress={handleTestQRCode}
          loading={isProcessing}
          disabled={isProcessing}
          style={styles.button}
        />
        <ThemedButton
          title="Iniciar prueba gratuita (7 días)"
          variant="outline"
          onPress={handleStartTrial}
          loading={isProcessing}
          disabled={isProcessing}
        />
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
  },
  scannerContainer: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  placeholderScanner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    gap: 16,
    padding: 24,
  },
  placeholderText: {
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    gap: 12,
  },
  text: {
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  button: {
    marginBottom: 12,
  },
});
