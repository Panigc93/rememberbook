import React from 'react';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'BookCheck'>;

export const BookCheckScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xxl" weight="bold" style={styles.title}>
        ¿Tienes el libro físico?
      </ThemedText>
      <ThemedText variant="secondary" style={styles.description}>
        Si tienes el libro "Cuéntame Tu Historia", escanea el código QR para desbloquear todas
        las funciones
      </ThemedText>
      <ThemedButton
        title="Sí, tengo el libro"
        onPress={() => navigation.navigate('QRScanner')}
        style={styles.button}
        fullWidth
      />
      <ThemedButton
        title="No tengo el libro"
        variant="outline"
        onPress={() => navigation.navigate('Purchase')}
        style={styles.button}
        fullWidth
      />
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
  description: {
    textAlign: 'center',
    marginBottom: 48,
  },
  button: {
    marginBottom: 16,
  },
});
