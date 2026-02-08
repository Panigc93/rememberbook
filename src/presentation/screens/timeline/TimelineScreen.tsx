import React, { useState } from 'react';
import { ThemedView, ThemedText, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, ScrollView, ActivityIndicator, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { AnswerRepository } from '@data/repositories/AnswerRepository';
import { QuestionRepository } from '@data/repositories/QuestionRepository';
import { ProjectRepository } from '@data/repositories/ProjectRepository';
import { Answer } from '@domain/models/Answer';
import { Question } from '@domain/models/Question';
import { Project } from '@domain/models/Project';

interface TimelineEntry {
  answer: Answer;
  question: Question;
  project: Project;
}

export const TimelineScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [entries, setEntries] = useState<TimelineEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const answerRepo = new AnswerRepository();
  const questionRepo = new QuestionRepository();
  const projectRepo = new ProjectRepository();

  useFocusEffect(
    React.useCallback(() => {
      loadTimeline();
    }, [])
  );

  const loadTimeline = async () => {
    try {
      setLoading(true);

      // Get all projects
      const projects = await projectRepo.findAll();
      if (projects.length === 0) {
        setEntries([]);
        setLoading(false);
        return;
      }

      // Get all answers from all projects
      const timelineEntries: TimelineEntry[] = [];

      for (const project of projects) {
        const answers = await answerRepo.findByProject(project.id);

        for (const answer of answers) {
          const question = await questionRepo.findById(answer.questionId);
          if (question) {
            timelineEntries.push({
              answer,
              question,
              project,
            });
          }
        }
      }

      // Sort by event date (most recent first)
      timelineEntries.sort((a, b) => {
        const dateA = a.answer.eventDate ? new Date(a.answer.eventDate).getTime() : 0;
        const dateB = b.answer.eventDate ? new Date(b.answer.eventDate).getTime() : 0;
        return dateB - dateA; // Descending order
      });

      setEntries(timelineEntries);
    } catch (error) {
      console.error('Error loading timeline:', error);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return t('timeline.noDate');
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getYearFromDate = (dateString?: string): string => {
    if (!dateString) return t('timeline.undated');
    const date = new Date(dateString);
    return date.getFullYear().toString();
  };

  // Group entries by year
  const groupedEntries: { [year: string]: TimelineEntry[] } = {};
  entries.forEach((entry) => {
    const year = getYearFromDate(entry.answer.eventDate?.toDateString());
    if (!groupedEntries[year]) {
      groupedEntries[year] = [];
    }
    groupedEntries[year].push(entry);
  });

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </ThemedView>
    );
  }

  if (entries.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <ThemedCard style={styles.emptyCard}>
          <MaterialCommunityIcons
            name={THEME_ICONS.timeline}
            size={64}
            color={theme.colors.textTertiary}
            style={styles.emptyIcon}
          />
          <ThemedText size="xl" weight="bold" style={styles.emptyTitle}>
            {t('timeline.empty')}
          </ThemedText>
          <ThemedText variant="secondary" style={styles.emptyText}>
            {t('timeline.emptyDescription')}
          </ThemedText>
        </ThemedCard>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText size="lg" variant="secondary" style={styles.header}>
          {t('timeline.totalAnswers', { count: entries.length })}
        </ThemedText>

        {Object.keys(groupedEntries)
          .sort((a, b) => {
            // Sort years descending, but put "undated" at the end
            if (a === t('timeline.undated')) return 1;
            if (b === t('timeline.undated')) return -1;
            return parseInt(b) - parseInt(a);
          })
          .map((year) => (
            <View key={year}>
              <View style={styles.yearHeader}>
                <View
                  style={[
                    styles.yearBadge,
                    { backgroundColor: theme.colors.primary + '20' },
                  ]}
                >
                  <ThemedText
                    size="lg"
                    weight="bold"
                    style={{ color: theme.colors.primary }}
                  >
                    {year}
                  </ThemedText>
                </View>
              </View>

              {groupedEntries[year].map((entry, index) => (
                <View key={entry.answer.id} style={styles.entryContainer}>
                  {/* Timeline connector */}
                  <View style={styles.timeline}>
                    <View
                      style={[
                        styles.timelineDot,
                        { backgroundColor: theme.colors.primary },
                      ]}
                    />
                    {index < groupedEntries[year].length - 1 && (
                      <View
                        style={[
                          styles.timelineLine,
                          { backgroundColor: theme.colors.border },
                        ]}
                      />
                    )}
                  </View>

                  {/* Entry card */}
                  <ThemedCard style={styles.card}>
                    <View style={styles.cardHeader}>
                      <ThemedText size="xs" variant="secondary">
                        {entry.project.name}
                      </ThemedText>
                      <ThemedText size="xs" variant="secondary">
                        {formatDate((entry.answer.eventDate)?.toDateString())}
                      </ThemedText>
                    </View>

                    <ThemedText
                      size="md"
                      weight="semibold"
                      style={styles.question}
                    >
                      {entry.question.text}
                    </ThemedText>

                    <ThemedText
                      size="sm"
                      variant="secondary"
                      numberOfLines={3}
                      style={styles.answer}
                    >
                      {entry.answer.text}
                    </ThemedText>

                    {entry.answer.author && (
                      <View style={styles.author}>
                        <ThemedText size="xs" variant="secondary">
                          👤 {entry.answer.author}
                        </ThemedText>
                      </View>
                    )}
                  </ThemedCard>
                </View>
              ))}
            </View>
          ))}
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
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    textAlign: 'center',
  },
  yearHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  yearBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  entryContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeline: {
    width: 40,
    alignItems: 'center',
    paddingTop: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  timelineLine: {
    width: 2,
    flex: 1,
  },
  card: {
    flex: 1,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  question: {
    marginBottom: 8,
  },
  answer: {
    lineHeight: 20,
  },
  author: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  emptyCard: {
    padding: 40,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 12,
  },
  emptyText: {
    textAlign: 'center',
  },
});
