import React from 'react';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { LicenseService } from '@infrastructure/services/LicenseService';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const licenseService = new LicenseService();

  const handleDevMode = async () => {
    // Para desarrollo: crear licencia de prueba y ir directo a Main
    await licenseService.startTrial();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' as any }],
      })
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xxxl" weight="bold" style={styles.title}>
        Cuéntame Tu Historia
      </ThemedText>
      <ThemedText size="lg" variant="secondary" style={styles.subtitle}>
        Preserva los recuerdos más valiosos de tu familia
      </ThemedText>
      <ThemedButton
        title="Comenzar"
        onPress={() => navigation.navigate('BookCheck')}
        style={styles.button}
        fullWidth
      />
      
      {/* DEV MODE: Botón para saltarse el onboarding */}
      {__DEV__ && (
        <ThemedButton
          title="🚀 Modo Desarrollo (Saltar onboarding)"
          variant="outline"
          onPress={handleDevMode}
          style={[styles.button, styles.devButton]}
          fullWidth
        />
      )}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 48,
  },
  button: {
    marginTop: 24,
  },
  devButton: {
    marginTop: 12,
    opacity: 0.7,
  },
});
