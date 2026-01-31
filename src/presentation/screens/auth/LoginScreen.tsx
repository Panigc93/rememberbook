import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';

export const LoginScreen: React.FC = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xl" weight="bold">
        Iniciar sesión
      </ThemedText>
      <ThemedText variant="secondary" style={styles.text}>
        Autenticación (se implementará en Task 3.1)
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  text: {
    marginTop: 16,
  },
});
