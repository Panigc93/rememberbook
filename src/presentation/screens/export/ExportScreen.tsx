import React, { useState, useEffect } from 'react';
import { ThemedView, ThemedText, ThemedButton, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, ScrollView, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { ProjectRepository } from '@data/repositories/ProjectRepository';
import { ExportService } from '@infrastructure/services/ExportService';
import { Project } from '@domain/models/Project';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Export'>;

export const ExportScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  
  const projectRepo = new ProjectRepository();
  const exportService = new ExportService();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const projectsList = await projectRepo.findAll();
      setProjects(projectsList);
      if (projectsList.length > 0) {
        setSelectedProject(projectsList[0]);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!selectedProject) {
      Alert.alert(t('export.error'), t('export.selectProject'));
      return;
    }

    setExporting(true);
    const result = await exportService.exportToPDF(selectedProject.id);
    setExporting(false);

    if (result.success) {
      Alert.alert(t('export.success'), result.message);
    } else {
      Alert.alert(t('export.error'), result.message);
    }
  };

  const handleExportJSON = async () => {
    if (!selectedProject) {
      Alert.alert(t('export.error'), t('export.selectProject'));
      return;
    }

    setExporting(true);
    const result = await exportService.exportToJSON(selectedProject.id);
    setExporting(false);

    if (result.success) {
      Alert.alert(t('export.success'), result.message);
    } else {
      Alert.alert(t('export.error'), result.message);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </ThemedView>
    );
  }

  if (projects.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <ThemedCard style={styles.emptyCard}>
          <ThemedText size="xl" weight="bold" style={styles.emptyTitle}>
            {t('export.noProjects')}
          </ThemedText>
          <ThemedText variant="secondary" style={styles.emptyText}>
            {t('export.createProjectFirst')}
          </ThemedText>
        </ThemedCard>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Import Button */}
        <ThemedButton
          title={`📥 ${t('import.title')}`}
          onPress={() => navigation.navigate('Import')}
          variant="outline"
          fullWidth
          style={styles.importButton}
        />

        <ThemedText size="lg" weight="semibold" style={styles.sectionTitle}>
          {t('export.selectProjectToExport')}
        </ThemedText>

        {projects.map((project) => (
          <TouchableOpacity
            key={project.id}
            onPress={() => setSelectedProject(project)}
          >
            <ThemedCard
              style={[
                styles.projectCard,
                selectedProject?.id === project.id && {
                  borderColor: theme.colors.primary,
                  borderWidth: 2,
                },
              ]}
            >
              <ThemedText size="md" weight="semibold">
                {project.name}
              </ThemedText>
              <ThemedText size="sm" variant="secondary">
                {t(`projects.types.${project.type}`)} • {project.language.toUpperCase()}
              </ThemedText>
            </ThemedCard>
          </TouchableOpacity>
        ))}

        <ThemedText size="lg" weight="semibold" style={styles.sectionTitle}>
          {t('export.selectFormat')}
        </ThemedText>

        <ThemedCard style={styles.formatCard}>
          <ThemedText size="md" weight="semibold" style={styles.formatTitle}>
            📄 {t('export.pdfFormat')}
          </ThemedText>
          <ThemedText size="sm" variant="secondary" style={styles.formatDescription}>
            {t('export.pdfDescription')}
          </ThemedText>
          <ThemedButton
            title={t('export.exportPDF')}
            onPress={handleExportPDF}
            loading={exporting}
            disabled={!selectedProject || exporting}
            fullWidth
            style={styles.exportButton}
          />
        </ThemedCard>

        <ThemedCard style={styles.formatCard}>
          <ThemedText size="md" weight="semibold" style={styles.formatTitle}>
            📦 {t('export.jsonFormat')}
          </ThemedText>
          <ThemedText size="sm" variant="secondary" style={styles.formatDescription}>
            {t('export.jsonDescription')}
          </ThemedText>
          <ThemedButton
            title={t('export.exportJSON')}
            onPress={handleExportJSON}
            variant="outline"
            loading={exporting}
            disabled={!selectedProject || exporting}
            fullWidth
            style={styles.exportButton}
          />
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
  importButton: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 16,
  },
  projectCard: {
    padding: 16,
    marginBottom: 12,
  },
  formatCard: {
    padding: 20,
    marginBottom: 16,
  },
  formatTitle: {
    marginBottom: 8,
  },
  formatDescription: {
    marginBottom: 16,
    lineHeight: 20,
  },
  exportButton: {
    marginTop: 8,
  },
  emptyCard: {
    padding: 40,
    alignItems: 'center',
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 12,
  },
  emptyText: {
    textAlign: 'center',
  },
});
