import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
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
  
  // Animations
  const scale = useRef(new Animated.Value(0.95)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animation
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      tension: 40,
      friction: 7,
    }).start();
    
    // Progress bar animation
    Animated.timing(progressWidth, {
      toValue: progress,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, []);

  useEffect(() => {
    // Update progress animation when it changes
    Animated.timing(progressWidth, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const animatedCardStyle = {
    transform: [{ scale }],
  };

  const animatedProgressStyle = {
    width: progressWidth.interpolate({
      inputRange: [0, 100],
      outputRange: ['0%', '100%'],
    }),
  };

  const handlePress = async () => {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  const handleEdit = async () => {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onEdit?.();
  };

  const handleDelete = async () => {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    onDelete?.();
  };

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
    <Animated.View style={animatedCardStyle}>
      <TouchableOpacity 
        onPress={handlePress} 
        activeOpacity={0.7}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`Project: ${project.name}`}
        accessibilityHint={`${progress}% complete. Tap to view details`}
        accessibilityState={{ selected: false }}
      >
        <ThemedCard style={styles.card}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <View 
                style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}
                accessible={false}
              >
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
                  <TouchableOpacity 
                    onPress={handleEdit} 
                    style={styles.actionButton} 
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    accessible={true}
                    accessibilityRole="button"
                    accessibilityLabel="Edit project"
                    accessibilityHint="Double tap to edit this project"
                  >
                    <Ionicons name="pencil" size={20} color={theme.colors.primary} />
                  </TouchableOpacity>
                )}
                {onDelete && (
                  <TouchableOpacity 
                    onPress={handleDelete} 
                    style={styles.actionButton} 
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    accessible={true}
                    accessibilityRole="button"
                    accessibilityLabel="Delete project"
                    accessibilityHint="Double tap to delete this project"
                  >
                    <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>

          {/* Progress Bar */}
          <View 
            style={styles.progressSection}
            accessible={true}
            accessibilityLabel={`Progress: ${answeredQuestions} of ${totalQuestions} questions answered, ${progress} percent complete`}
          >
            <View style={styles.progressHeader}>
              <Text style={[styles.progressText, { color: theme.colors.textSecondary }]}>
                {answeredQuestions} de {totalQuestions} preguntas respondidas
              </Text>
              <Text style={[styles.progressPercent, { color: getProgressColor(progress) }]}>
                {progress}%
              </Text>
            </View>
            <View style={[styles.progressBarBackground, { backgroundColor: theme.colors.border }]}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  animatedProgressStyle,
                  {
                    backgroundColor: getProgressColor(progress),
                  },
                ]}
              />
            </View>
          </View>

        {/* Footer */}
        <View style={styles.footer} accessible={false}>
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
    </Animated.View>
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
