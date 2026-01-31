import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';

export const AnswerDetailScreen: React.FC = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xl" weight="bold">
        Responder pregunta
      </ThemedText>
      <ThemedText variant="secondary" style={styles.text}>
        Editor de respuestas (se implementará en Task 2.5)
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
