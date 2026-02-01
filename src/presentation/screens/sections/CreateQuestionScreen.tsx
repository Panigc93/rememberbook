import React, { useState } from 'react';
import { View, StyleSheet, TextInput, ScrollView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';
import { QuestionService } from '@domain/services/QuestionService';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'CreateQuestion'>;

export const CreateQuestionScreen: React.FC<Props> = ({ route, navigation }) => {
  const { projectId, section } = route.params;
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [questionText, setQuestionText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!questionText.trim()) {
      Alert.alert(t('questions.error'), t('questions.emptyQuestion'));
      return;
    }

    if (questionText.trim().length < 10) {
      Alert.alert(t('questions.error'), t('questions.questionTooShort'));
      return;
    }

    setLoading(true);
    try {
      const questionService = new QuestionService();
      await questionService.createCustomQuestion({
        projectId,
        section,
        text: questionText.trim(),
      });

      Alert.alert(t('questions.success'), t('questions.questionCreated'), [
        {
          text: t('common.ok'),
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.error('Error creating question:', error);
      Alert.alert(t('questions.error'), t('questions.createFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoCard}>
          <ThemedText size="md" weight="bold" style={styles.infoTitle}>
            {t('questions.addingTo')}
          </ThemedText>
          <ThemedText size="lg" variant="secondary">
            {t(`sections.${section}`)}
          </ThemedText>
        </View>

        <View style={styles.formSection}>
          <ThemedText size="md" weight="semibold" style={styles.label}>
            {t('questions.questionText')}
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            value={questionText}
            onChangeText={setQuestionText}
            placeholder={t('questions.questionPlaceholder')}
            placeholderTextColor={theme.colors.textTertiary}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            maxLength={500}
          />
          <ThemedText size="xs" variant="secondary" style={styles.charCount}>
            {questionText.length} / 500
          </ThemedText>
        </View>

        <View style={styles.tipsCard}>
          <ThemedText size="sm" weight="semibold" style={styles.tipsTitle}>
            💡 {t('questions.tips')}
          </ThemedText>
          <ThemedText size="sm" variant="secondary" style={styles.tipText}>
            • {t('questions.tip1')}
          </ThemedText>
          <ThemedText size="sm" variant="secondary" style={styles.tipText}>
            • {t('questions.tip2')}
          </ThemedText>
          <ThemedText size="sm" variant="secondary" style={styles.tipText}>
            • {t('questions.tip3')}
          </ThemedText>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.colors.card }]}>
        <ThemedButton
          title={t('questions.create')}
          onPress={handleCreate}
          loading={loading}
          disabled={!questionText.trim() || loading}
          fullWidth
        />
      </View>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  infoCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    marginBottom: 24,
  },
  infoTitle: {
    marginBottom: 4,
  },
  formSection: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
  },
  charCount: {
    marginTop: 4,
    textAlign: 'right',
  },
  tipsCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFF3E0',
  },
  tipsTitle: {
    marginBottom: 12,
  },
  tipText: {
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
});

