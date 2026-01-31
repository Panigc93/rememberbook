import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedCard } from '@presentation/components/themed/ThemedCard';
import { useTheme } from '@infrastructure/theme/ThemeProvider';
import { Project } from '@domain/models/Project';
import { ProjectType } from '@domain/types/enums';

interface ProjectCardProps {
  project: Project;
  progress: number;
  totalQuestions: number;
  answeredQuestions: number;
  onPress: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  progress,
  totalQuestions,
  answeredQuestions,
  onPress,
  onEdit,
  onDelete,
}) => {
  const { theme } = useTheme();

  const getProjectTypeIcon = (type: ProjectType): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case ProjectType.MOTHER:
        return 'woman';
      case ProjectType.FATHER:
        return 'man';
      case ProjectType.GRANDFATHER:
      case ProjectType.GRANDMOTHER:
        return 'people';
      case ProjectType.SELF:
        return 'person';
      case ProjectType.OTHER:
      default:
        return 'book';
    }
  };

  const getProgressColor = (progress: number): string => {
    if (progress === 0) return theme.colors.textSecondary;
    if (progress < 30) return '#F59E0B'; // Orange
    if (progress < 70) return '#3B82F6'; // Blue
    return '#10B981'; // Green
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <ThemedCard style={styles.card}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
              <Ionicons name={getProjectTypeIcon(project.type)} size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={1}>
                {project.name}
              </Text>
              <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                {project.type}
              </Text>
            </View>
          </View>
          {(onEdit || onDelete) && (
            <View style={styles.actions}>
              {onEdit && (
                <TouchableOpacity onPress={onEdit} style={styles.actionButton} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Ionicons name="pencil" size={20} color={theme.colors.primary} />
                </TouchableOpacity>
              )}
              {onDelete && (
                <TouchableOpacity onPress={onDelete} style={styles.actionButton} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressText, { color: theme.colors.textSecondary }]}>
              {answeredQuestions} de {totalQuestions} preguntas respondidas
            </Text>
            <Text style={[styles.progressPercent, { color: getProgressColor(progress) }]}>
              {progress}%
            </Text>
          </View>
          <View style={[styles.progressBarBackground, { backgroundColor: theme.colors.border }]}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${progress}%`,
                  backgroundColor: getProgressColor(progress),
                },
              ]}
            />
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
              {new Date(project.createdAt).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="language-outline" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
              {project.language === 'es-ES' ? 'Español' : 'English'}
            </Text>
          </View>
        </View>
      </ThemedCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  actionButton: {
    marginLeft: 12,
    padding: 4,
  },
  progressSection: {
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressBarBackground: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    marginLeft: 4,
  },
});
