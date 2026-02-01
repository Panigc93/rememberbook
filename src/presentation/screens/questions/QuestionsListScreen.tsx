import React, { useState, useEffect } from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, FlatList, TouchableOpacity, View, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { ProjectsStackParamList } from '../../navigation/types';
import { QuestionRepository } from '@data/repositories/QuestionRepository';
import { Question } from '@domain/models/Question';
import { useTheme } from '@infrastructure/theme';
import { EmptyState } from '@presentation/components/common';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'QuestionsList'>;

export const QuestionsListScreen: React.FC<Props> = ({ route, navigation }) => {
  const { projectId, section } = route.params;
  const { theme } = useTheme();
  const { i18n } = useTranslation();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Reload when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadQuestions();
    }, [projectId, section])
  );

  const loadQuestions = async () => {
    try {
      const questionRepo = new QuestionRepository();
      const lang = i18n.language.startsWith('es') ? 'es' : 'en';
      console.log(`[QuestionsListScreen] Loading questions - projectId: ${projectId}, section: ${section}, lang: ${lang}`);
      const questionsList = await questionRepo.findBySection(section, projectId, lang);
      console.log(`[QuestionsListScreen] Loaded ${questionsList.length} questions for section ${section}`);
      if (questionsList.length > 0) {
        console.log(`[QuestionsListScreen] First question:`, questionsList[0]);
      }
      setQuestions(questionsList);
    } catch (error) {
      console.error('[QuestionsListScreen] Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadQuestions();
    setRefreshing(false);
  };

  const renderQuestion = ({ item, index }: { item: Question; index: number }) => (
    <TouchableOpacity
      style={[styles.questionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => {
        navigation.navigate('AnswerDetail', {
          projectId,
          questionId: item.id,
        });
      }}
    >
      <View style={styles.questionHeader}>
        <ThemedText size="sm" variant="secondary" weight="medium">
          {index + 1}
        </ThemedText>
        {item.type === 'custom' && (
          <ThemedText size="xs" style={{ color: theme.colors.primary }}>
            Personalizada
          </ThemedText>
        )}
      </View>
      <ThemedText size="md" style={styles.questionText}>
        {item.text}
      </ThemedText>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText variant="secondary">Cargando preguntas...</ThemedText>
      </ThemedView>
    );
  }

  if (questions.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <EmptyState
          icon="📝"
          title="Sin preguntas"
          message="Agrega tu primera pregunta personalizada"
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText size="sm" variant="secondary" style={styles.subtitle}>
        {questions.length} {questions.length === 1 ? 'pregunta' : 'preguntas'}
      </ThemedText>
      <FlatList
        data={questions}
        keyExtractor={(item) => item.id}
        renderItem={renderQuestion}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    marginBottom: 16,
  },
  list: {
    gap: 12,
  },
  questionCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  questionText: {
    lineHeight: 22,
  },
});
