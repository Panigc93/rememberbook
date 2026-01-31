import React, { useState } from 'react';
import { ThemedView, ThemedText, ThemedButton, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, Linking, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { useTheme } from '@infrastructure/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AMAZON_BOOK_URL = 'https://amazon.com'; // TODO: Replace with actual book URL

export const PurchaseScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const licenseService = new LicenseService();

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

  const handlePurchaseDigital = async () => {
    // TODO: Implement in-app purchase with expo-in-app-purchases
    Alert.alert(
      'Compra digital',
      'La compra dentro de la app estará disponible próximamente. Por ahora, puedes iniciar tu prueba gratuita de 7 días.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Iniciar prueba',
          onPress: handleStartTrial,
        },
      ]
    );
  };

  const handleBuyBook = () => {
    Linking.openURL(AMAZON_BOOK_URL);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText size="xxl" weight="bold" style={styles.title}>
          Elige tu opción
        </ThemedText>
        <ThemedText variant="secondary" style={styles.subtitle}>
          Preserva las historias más importantes de tu familia
        </ThemedText>

        {/* Option 1: Free Trial */}
        <ThemedCard style={styles.card}>
          <ThemedText size="lg" weight="bold" style={styles.cardTitle}>
            Prueba gratuita - 7 días
          </ThemedText>
          <ThemedText variant="secondary" style={styles.cardDescription}>
            • Acceso completo a todas las funciones{' \n'}
            • 1 proyecto durante el período de prueba{' \n'}
            • Sin tarjeta de crédito requerida{' \n'}
            • Cancelación automática
          </ThemedText>
          <ThemedButton
            title="Iniciar prueba gratuita"
            onPress={handleStartTrial}
            loading={isProcessing}
            fullWidth
            style={styles.button}
          />
        </ThemedCard>

        {/* Option 2: Digital Purchase */}
        <ThemedCard style={styles.card}>
          <ThemedView style={styles.priceContainer}>
            <ThemedText size="xxxl" weight="bold" style={{ color: theme.colors.primary }}>
              $2.99
            </ThemedText>
            <ThemedText variant="secondary"> USD</ThemedText>
          </ThemedView>
          <ThemedText size="lg" weight="bold" style={styles.cardTitle}>
            Desbloqueo digital
          </ThemedText>
          <ThemedText variant="secondary" style={styles.cardDescription}>
            • Acceso ilimitado de por vida{' \n'}
            • Proyectos ilimitados{' \n'}
            • Todas las funciones premium{' \n'}
            • Actualizaciones futuras incluidas
          </ThemedText>
          <ThemedButton
            title="Comprar ahora"
            variant="outline"
            onPress={handlePurchaseDigital}
            fullWidth
            style={styles.button}
          />
        </ThemedCard>

        {/* Option 3: Physical Book */}
        <ThemedCard style={styles.card}>
          <ThemedText size="lg" weight="bold" style={styles.cardTitle}>
            Comprar libro físico
          </ThemedText>
          <ThemedText variant="secondary" style={styles.cardDescription}>
            Incluye código QR para desbloqueo automático de la app + experiencia física única
          </ThemedText>
          <ThemedButton
            title="Ver en Amazon"
            variant="ghost"
            onPress={handleBuyBook}
            fullWidth
            style={styles.button}
          />
        </ThemedCard>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 12,
  },
  cardDescription: {
    marginBottom: 16,
    lineHeight: 24,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
  },
});
