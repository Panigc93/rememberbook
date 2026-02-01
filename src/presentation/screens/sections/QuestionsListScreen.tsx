import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { EmptyState, ErrorState } from '@presentation/components/common';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { Question } from '@domain/models/Question';
import { QuestionService } from '@domain/services/QuestionService';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'QuestionsList'>;

interface QuestionWithStatus extends Question {
  isAnswered: boolean;
}

export const QuestionsListScreen: React.FC<Props> = ({ route, navigation }) => {
  const { projectId, section } = route.params;
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [questions, setQuestions] = useState<QuestionWithStatus[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadQuestions();
  }, [projectId, section]);

  const loadQuestions = async () => {
    try {
      setError(null);
      const service = new QuestionService();
      const questionsWithStatus = await service.getQuestionsBySection(projectId, section);
      setQuestions(questionsWithStatus);
    } catch (error) {
      console.error('Error loading questions:', error);
      setError(t('errors.loadingErrorMessage'));
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadQuestions();
    setRefreshing(false);
  };

  const handleAddCustomQuestion = () => {
    navigation.navigate('CreateQuestion', { projectId, section });
  };

  const handleQuestionPress = (question: QuestionWithStatus) => {
    // Navigate to answer screen
    navigation.navigate('AnswerDetail', {
      projectId,
      questionId: question.id,
      answerId: question.isAnswered ? question.id : undefined, // TODO: Get actual answerId
    });
  };

  const renderQuestion = ({ item }: { item: QuestionWithStatus }) => {
    return (
      <TouchableOpacity
        onPress={() => handleQuestionPress(item)}
        style={[
          styles.questionCard,
          {
            backgroundColor: theme.colors.card,
            borderLeftColor: item.isAnswered ? '#4CAF50' : '#E0E0E0',
          },
        ]}
      >
        <View style={styles.questionHeader}>
          <View style={styles.statusIndicator}>
            {item.isAnswered ? (
              <View style={[styles.statusBadge, { backgroundColor: '#4CAF50' }]}>
                <ThemedText size="xs" style={{ color: '#fff' }}>
                  ✓
                </ThemedText>
              </View>
            ) : (
              <View style={[styles.statusBadge, { backgroundColor: '#E0E0E0' }]}>
                <ThemedText size="xs" variant="secondary">
                  ?
                </ThemedText>
              </View>
            )}
          </View>
          <View style={styles.questionContent}>
            <ThemedText size="md" weight="medium">
              {item.text}
            </ThemedText>
            <ThemedText size="xs" variant="secondary" style={styles.questionMeta}>
              {item.type === 'custom' ? t('questions.custom') : t('questions.native')}
            </ThemedText>
          </View>
          <View style={styles.chevron}>
            <ThemedText variant="secondary">›</ThemedText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => (
    <EmptyState
      icon="📝"
      title={t('questions.noQuestions')}
      description={t('questions.addFirstQuestion')}
      actionLabel={t('questions.addCustom')}
      onAction={handleAddCustomQuestion}
      secondary
    />
  );

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <ThemedText style={styles.loadingText}>{t('common.loading')}</ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.container}>
        <ErrorState
          title={t('errors.loadingError')}
          message={error}
          onRetry={loadQuestions}
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { backgroundColor: theme.colors.card }]}>
        <ThemedText size="xl" weight="bold">
          {t(`sections.${section}`)}
        </ThemedText>
        <ThemedText size="sm" variant="secondary">
          {questions.filter((q) => q.isAnswered).length} / {questions.length}{' '}
          {t('sections.completed')}
        </ThemedText>
      </View>

      <FlatList
        data={questions}
        renderItem={renderQuestion}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <View style={[styles.footer, { backgroundColor: theme.colors.card }]}>
        <ThemedButton
          title={t('questions.addCustom')}
          onPress={handleAddCustomQuestion}
          variant="outline"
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  header: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  questionCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    marginRight: 12,
  },
  statusBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionContent: {
    flex: 1,
  },
  questionMeta: {
    marginTop: 4,
  },
  chevron: {
    marginLeft: 8,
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

