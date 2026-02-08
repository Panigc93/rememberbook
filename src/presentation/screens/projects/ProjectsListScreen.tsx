import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert, RefreshControl, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedView } from '@presentation/components/themed/ThemedView';
import { ThemedText } from '@presentation/components/themed/ThemedText';
import { ThemedButton } from '@presentation/components/themed/ThemedButton';
import { EmptyState, ErrorState } from '@presentation/components/common';
import { ProjectCard } from '@presentation/components/projects/ProjectCard';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ProjectService } from '@domain/services/ProjectService';
import { Project } from '@domain/models/Project';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'ProjectsList'>;

interface ProjectWithStats extends Project {
  progress: number;
  totalQuestions: number;
  answeredQuestions: number;
}

export const ProjectsListScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [projects, setProjects] = useState<ProjectWithStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const projectService = new ProjectService();

  const loadProjects = async (showLoader: boolean = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      }
      setError(null);

      // For MVP, we'll use userId = '1' (no auth yet)
      const userId = '1';
      const projectsList = await projectService.getProjects(userId);

      // Get stats for each project
      const projectsWithStats = await Promise.all(
        projectsList.map(async (project: Project) => {
          const stats = await projectService.getProjectStats(project.id);
          return {
            ...project,
            ...stats,
          };
        })
      );

      setProjects(projectsWithStats);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError(t('errors.loadingErrorMessage'));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProjects();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadProjects(false);
  };

  const handleCreateProject = async () => {
    // Check project limit before navigating
    const limitCheck = await projectService.checkProjectLimit();
    
    if (!limitCheck.allowed) {
      Alert.alert(
        'Límite alcanzado',
        limitCheck.message,
        [
          { text: 'Entendido', style: 'cancel' },
          { text: 'Desbloquear app', onPress: () => {/* TODO: Navigate to purchase */} }
        ]
      );
      return;
    }

    navigation.navigate('CreateProject');
  };

  const handleProjectPress = (project: Project) => {
    navigation.navigate('Sections', { projectId: project.id });
  };

  const handleEditProject = (project: Project) => {
    navigation.navigate('EditProject', { projectId: project.id });
  };

  const handleDeleteProject = (project: Project) => {
    Alert.alert(
      'Eliminar proyecto',
      `¿Estás seguro de que quieres eliminar "${project.name}"? Esta acción no se puede deshacer y se perderán todas las respuestas y archivos asociados.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const result = await projectService.deleteProject(project.id);
            if (result.success) {
              Alert.alert('Éxito', result.message);
              loadProjects(false);
            } else {
              Alert.alert('Error', result.message);
            }
          },
        },
      ]
    );
  };

  const renderEmptyState = () => (
    <EmptyState
      icon={THEME_ICONS.projects}
      title={t('projects.noProjects')}
      description={t('projects.createFirst')}
      actionLabel={t('projects.createNew')}
      onAction={handleCreateProject}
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
          onRetry={() => loadProjects()}
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProjectCard
            project={item}
            progress={item.progress}
            totalQuestions={item.totalQuestions}
            answeredQuestions={item.answeredQuestions}
            onPress={() => handleProjectPress(item)}
            onEdit={() => handleEditProject(item)}
            onDelete={() => handleDeleteProject(item)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          projects.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }
        ListFooterComponent={() => (
          <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
            <ThemedButton
              title={t('projects.createNew')}
              onPress={handleCreateProject}
              variant="primary"
              style={styles.createButton}
            />
          </View>
        )}
      />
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
  listContent: {
    padding: 16,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
  createButton: {
    width: '100%',
  },
});

