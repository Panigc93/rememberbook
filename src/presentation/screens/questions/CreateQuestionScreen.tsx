import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';

export const CreateQuestionScreen: React.FC = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xl" weight="bold">
        Crear pregunta personalizada
      </ThemedText>
      <ThemedText variant="secondary" style={styles.text}>
        Formulario (se implementará en Task 2.4)
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  text: {
    marginTop: 16,
  },
});
