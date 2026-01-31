import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert, RefreshControl, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ThemedView } from '@presentation/components/themed/ThemedView';
import { ThemedText } from '@presentation/components/themed/ThemedText';
import { ThemedButton } from '@presentation/components/themed/ThemedButton';
import { ProjectCard } from '@presentation/components/projects/ProjectCard';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ProjectService } from '@domain/services/ProjectService';
import { Project } from '@domain/models/Project';
import { useTheme } from '@infrastructure/theme/ThemeProvider';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'ProjectsList'>;

interface ProjectWithStats extends Project {
  progress: number;
  totalQuestions: number;
  answeredQuestions: number;
}

export const ProjectsListScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const [projects, setProjects] = useState<ProjectWithStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const projectService = new ProjectService();

  const loadProjects = async (showLoader: boolean = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      }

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
      Alert.alert('Error', 'No se pudieron cargar los proyectos');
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
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
        <Ionicons name="folder-open-outline" size={64} color={theme.colors.primary} />
      </View>
      <ThemedText size="xl" style={styles.emptyTitle}>
        No hay proyectos
      </ThemedText>
      <ThemedText style={styles.emptyText}>
        Crea tu primer proyecto para comenzar a responder preguntas y construir tu historia
      </ThemedText>
      <ThemedButton
        title="Crear primer proyecto"
        onPress={handleCreateProject}
        variant="primary"
        style={styles.emptyButton}
      />
    </View>
  );

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <ThemedText style={styles.loadingText}>Cargando proyectos...</ThemedText>
        </View>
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
      />
      {projects.length > 0 && (
        <View style={styles.footer}>
          <ThemedButton
            title="Crear nuevo proyecto"
            onPress={handleCreateProject}
            variant="primary"
            style={styles.createButton}
          />
        </View>
      )}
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
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 32,
  },
  emptyButton: {
    minWidth: 200,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  createButton: {
    width: '100%',
  },
});

