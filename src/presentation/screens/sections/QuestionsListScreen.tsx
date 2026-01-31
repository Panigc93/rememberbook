import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { Question } from '@domain/models/Question';
import { QuestionType } from '@domain/types/enums';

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

  useEffect(() => {
    loadQuestions();
  }, [projectId, section]);

  const loadQuestions = async () => {
    try {
      // TODO: Implement QuestionService
      // For now, mock data
      const mockQuestions: QuestionWithStatus[] = [
        {
          id: '1',
          projectId,
          section,
          text: '¿Cuál es tu primer recuerdo de infancia?',
          order: 1,
          language: 'es',
          type: QuestionType.NATIVE,
          createdAt: new Date(),
          isAnswered: true,
        },
        {
          id: '2',
          projectId,
          section,
          text: '¿Cuál era tu juguete favorito?',
          order: 2,
          language: 'es',
          type: QuestionType.NATIVE,
          createdAt: new Date(),
          isAnswered: false,
        },
        {
          id: '3',
          projectId,
          section,
          text: '¿Qué te gustaba hacer en tu tiempo libre?',
          order: 3,
          language: 'es',
          type: QuestionType.NATIVE,
          createdAt: new Date(),
          isAnswered: true,
        },
        {
          id: '4',
          projectId,
          section,
          text: '¿Recuerdas alguna travesura especial?',
          order: 4,
          language: 'es',
          type: QuestionType.NATIVE,
          createdAt: new Date(),
          isAnswered: false,
        },
        {
          id: '5',
          projectId,
          section,
          text: '¿Cuál era tu comida favorita?',
          order: 5,
          language: 'es',
          type: QuestionType.NATIVE,
          createdAt: new Date(),
          isAnswered: false,
        },
      ];

      setQuestions(mockQuestions);
    } catch (error) {
      console.error('Error loading questions:', error);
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
    // TODO: Navigate to answer screen
    console.log('Navigate to answer for question:', question.id);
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
    <View style={styles.emptyContainer}>
      <ThemedText size="xl" style={styles.emptyIcon}>
        📝
      </ThemedText>
      <ThemedText size="lg" weight="bold" style={styles.emptyTitle}>
        {t('questions.noQuestions')}
      </ThemedText>
      <ThemedText variant="secondary" style={styles.emptyText}>
        {t('questions.addFirstQuestion')}
      </ThemedText>
    </View>
  );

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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    paddingHorizontal: 40,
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

