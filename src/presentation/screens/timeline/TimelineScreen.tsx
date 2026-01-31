import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';

export const TimelineScreen: React.FC = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xl" weight="bold">
        Línea de tiempo
      </ThemedText>
      <ThemedText variant="secondary" style={styles.text}>
        Vista cronológica (se implementará en Task 3.4)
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
