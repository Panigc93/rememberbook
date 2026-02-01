import React, { useState, useEffect } from 'react';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { StyleSheet, Alert, Linking, Platform } from 'react-native';
// import { BarCodeScanner } from 'expo-barcode-scanner';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const QRScannerScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [hasPermission, setHasPermission] = useState<boolean | null>(false);
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const licenseService = new LicenseService();

  useEffect(() => {
    // BarCodeScanner temporalmente deshabilitado para Expo Go SDK 54
    setHasPermission(false);
    // (async () => {
    //   const { status } = await BarCodeScanner.requestPermissionsAsync();
    //   setHasPermission(status === 'granted');
    // })();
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
        {/* BarCodeScanner temporalmente deshabilitado */}
        <ThemedView style={styles.placeholderScanner}>
          <ThemedText size="lg" weight="bold">
            📷
          </ThemedText>
          <ThemedText variant="secondary" style={styles.placeholderText}>
            Cámara QR no disponible en Expo Go SDK 54
          </ThemedText>
          <ThemedText variant="secondary" style={styles.placeholderText}>
            Usa el botón de abajo para iniciar prueba
          </ThemedText>
        </ThemedView>
        {/* <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        {scanned && (
          <ThemedView style={styles.overlay}>
            <ThemedText size="lg" weight="bold" style={{ color: 'white' }}>
              Procesando...
            </ThemedText>
          </ThemedView>
        )} */}
      </ThemedView>

      <ThemedView style={styles.footer}>
        <ThemedButton
          title="Escanear más tarde (iniciar prueba)"
          variant="ghost"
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
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
  },
  scannerContainer: {
    flex: 1,
    margin: 24,
    borderRadius: 16,
    overflow: 'hidden',
  },
  placeholderScanner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    gap: 16,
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
    padding: 24,
    paddingBottom: 48,
  },
  text: {
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    marginBottom: 16,
  },
});
