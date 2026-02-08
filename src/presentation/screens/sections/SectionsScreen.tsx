import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedImagePlaceholder } from '@presentation/components/themed';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';
import { ProjectService } from '@domain/services/ProjectService';
import { Section } from '@domain/types/enums';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'Sections'>;

interface SectionData {
  section: Section;
  totalQuestions: number;
  answeredQuestions: number;
  percentage: number;
}

export const SectionsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { projectId } = route.params;
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [sections, setSections] = useState<SectionData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [projectName, setProjectName] = useState('');

  useEffect(() => {
    loadProjectName();
  }, [projectId]);

  // Reload sections when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadSections();
    }, [projectId])
  );

  const loadProjectName = async () => {
    try {
      const projectService = new ProjectService();
      const project = await projectService.getProject(projectId);
      if (project) {
        setProjectName(project.name);
      }
    } catch (error) {
      console.error('Error loading project:', error);
    }
  };

  const loadSections = async () => {
    try {
      const projectService = new ProjectService();
      const stats = await projectService.getSectionProgress(projectId);
      
      console.log('[SectionsScreen] Section stats:', stats);
      
      // Convert stats to SectionData format
      const sectionsData: SectionData[] = Object.values(Section).map((section) => {
        const sectionStat = stats.find((s) => s.section === section);
        const totalQuestions = sectionStat?.totalQuestions || 0;
        const answeredQuestions = sectionStat?.answeredQuestions || 0;
        
        // Handle division by zero
        let percentage = 0;
        if (totalQuestions > 0) {
          percentage = Math.round((answeredQuestions / totalQuestions) * 100);
        }
        
        return {
          section,
          totalQuestions,
          answeredQuestions,
          percentage,
        };
      });
      
      console.log('[SectionsScreen] Formatted sections:', sectionsData);
      setSections(sectionsData);
    } catch (error) {
      console.error('Error loading sections:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSections();
    setRefreshing(false);
  };

  const getSectionIcon = (section: Section): string => {
    switch (section) {
      case Section.CHILDHOOD:
        return THEME_ICONS.sectionChildhood;
      case Section.ADOLESCENCE:
        return THEME_ICONS.sectionAdolescence;
      case Section.YOUTH:
        return THEME_ICONS.sectionYouth;
      case Section.ADULTHOOD:
        return THEME_ICONS.sectionAdulthood;
      case Section.REFLECTION:
        return THEME_ICONS.sectionReflection;
      default:
        return 'text-box-outline';
    }
  };

  const getProgressColor = (percentage: number): string => {
    if (percentage === 0) return theme.colors.textTertiary;
    if (percentage < 30) return '#FF9800';
    if (percentage < 70) return '#2196F3';
    return '#4CAF50';
  };

  const renderSection = ({ item }: { item: SectionData }) => {
    const progressColor = getProgressColor(item.percentage);

    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('QuestionsList', { projectId, section: item.section })}
        style={[styles.sectionCard, { backgroundColor: theme.colors.card }]}
      >
        <View style={styles.sectionHeader}>
          <ThemedImagePlaceholder iconName={getSectionIcon(item.section)} size="md" />
          <View style={styles.sectionInfo}>
            <ThemedText size="lg" weight="bold">
              {t(`sections.${item.section}`)}
            </ThemedText>
            <ThemedText size="sm" variant="secondary">
              {item.answeredQuestions} / {item.totalQuestions} {t('sections.completed')}
            </ThemedText>
          </View>
          <ThemedText size="xl" weight="bold" style={{ color: progressColor }}>
            {item.percentage}%
          </ThemedText>
        </View>

        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${item.percentage}%`,
                backgroundColor: progressColor,
              },
            ]}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { backgroundColor: theme.colors.card }]}>
        <ThemedText size="xl" weight="bold">
          {projectName}
        </ThemedText>
        <ThemedText size="sm" variant="secondary">
          {t('sections.selectSection')}
        </ThemedText>
      </View>

      <FlatList
        data={sections}
        renderItem={renderSection}
        keyExtractor={(item) => item.section}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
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
  },
  sectionCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionInfo: {
    flex: 1,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});

