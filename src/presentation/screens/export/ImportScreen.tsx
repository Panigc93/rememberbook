import React, { useState } from 'react';
import { ThemedView, ThemedText, ThemedButton, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { ExportService } from '@infrastructure/services/ExportService';
import * as DocumentPicker from 'expo-document-picker';

export const ImportScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [importing, setImporting] = useState(false);
  
  const exportService = new ExportService();

  const handleImportJSON = async () => {
    try {
      setImporting(true);

      if (Platform.OS === 'web') {
        // Web: use file input
        // @ts-ignore
        if (typeof window !== 'undefined') {
          // @ts-ignore
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = '.json';
          input.onchange = async (e: any) => {
            const file = e.target.files[0];
            if (file) {
              // @ts-ignore
              const reader = new FileReader();
              reader.onload = async (event) => {
                const jsonData = event.target?.result as string;
                await processImport(jsonData);
              };
              reader.readAsText(file);
            } else {
              setImporting(false);
            }
          };
          input.click();
        } else {
          setImporting(false);
          Alert.alert(t('import.error'), 'Browser not supported');
        }
      } else {
        // Mobile: use document picker
        const result = await DocumentPicker.getDocumentAsync({
          type: 'application/json',
          copyToCacheDirectory: true,
        });

        if (result.canceled) {
          setImporting(false);
          return;
        }

        // Read file content
        const FileSystem = require('expo-file-system');
        const jsonData = await FileSystem.readAsStringAsync(result.assets[0].uri);
        await processImport(jsonData);
      }
    } catch (error) {
      console.error('Error picking file:', error);
      setImporting(false);
      Alert.alert(t('import.error'), t('import.failedToRead'));
    }
  };

  const processImport = async (jsonData: string) => {
    const result = await exportService.importFromJSON(jsonData);
    setImporting(false);

    if (result.success) {
      Alert.alert(
        t('import.success'),
        result.message,
        [{ text: t('common.ok') }]
      );
    } else {
      Alert.alert(t('import.error'), result.message);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedCard style={styles.card}>
          <ThemedText size="xxl" weight="bold" style={styles.title}>
            📥 {t('import.title')}
          </ThemedText>
          <ThemedText size="md" variant="secondary" style={styles.description}>
            {t('import.description')}
          </ThemedText>

          <ThemedView style={styles.stepsContainer}>
            <ThemedText size="sm" weight="semibold" style={styles.stepTitle}>
              {t('import.howTo')}
            </ThemedText>
            <ThemedText size="sm" variant="secondary" style={styles.step}>
              1. {t('import.step1')}
            </ThemedText>
            <ThemedText size="sm" variant="secondary" style={styles.step}>
              2. {t('import.step2')}
            </ThemedText>
            <ThemedText size="sm" variant="secondary" style={styles.step}>
              3. {t('import.step3')}
            </ThemedText>
          </ThemedView>

          <ThemedButton
            title={t('import.selectFile')}
            onPress={handleImportJSON}
            loading={importing}
            fullWidth
            style={styles.button}
          />

          <ThemedCard style={[styles.warningCard, { backgroundColor: theme.colors.warning + '20' }]}>
            <ThemedText size="sm" style={{ color: theme.colors.warning }}>
              ⚠️ {t('import.warning')}
            </ThemedText>
          </ThemedCard>
        </ThemedCard>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  card: {
    padding: 24,
  },
  title: {
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  stepsContainer: {
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  stepTitle: {
    marginBottom: 12,
  },
  step: {
    marginBottom: 8,
    lineHeight: 20,
  },
  button: {
    marginBottom: 20,
  },
  warningCard: {
    padding: 12,
    borderRadius: 8,
  },
});
