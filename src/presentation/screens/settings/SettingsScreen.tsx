import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, ScrollView } from 'react-native';

export const SettingsScreen: React.FC = () => {
  return (
    <ThemedView style={styles.container}>
      <ScrollView>
        <ThemedText size="xl" weight="bold" style={styles.title}>
          Configuración
        </ThemedText>
        <ThemedText variant="secondary">
          Opciones de configuración (se implementará en Task 3.3)
        </ThemedText>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    padding: 24,
    paddingBottom: 16,
  },
});
