import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ThemedView } from '@presentation/components/themed/ThemedView';
import { ThemedText } from '@presentation/components/themed/ThemedText';
import { ThemedButton } from '@presentation/components/themed/ThemedButton';
import { ThemedCard } from '@presentation/components/themed/ThemedCard';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ProjectService } from '@domain/services/ProjectService';
import { Project } from '@domain/models/Project';
import { ProjectType } from '@domain/types/enums';
import { useTheme } from '@infrastructure/theme/ThemeProvider';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'EditProject'>;

const PROJECT_TYPES = [
  { value: ProjectType.MOTHER, label: { es: 'Madre', en: 'Mother' }, icon: 'woman' as const },
  { value: ProjectType.FATHER, label: { es: 'Padre', en: 'Father' }, icon: 'man' as const },
  { value: ProjectType.GRANDFATHER, label: { es: 'Abuelo', en: 'Grandfather' }, icon: 'people' as const },
  { value: ProjectType.GRANDMOTHER, label: { es: 'Abuela', en: 'Grandmother' }, icon: 'people' as const },
  { value: ProjectType.SELF, label: { es: 'Yo mismo', en: 'Myself' }, icon: 'person' as const },
  { value: ProjectType.OTHER, label: { es: 'Otro', en: 'Other' }, icon: 'book' as const },
];

export const EditProjectScreen: React.FC<Props> = ({ navigation, route }) => {
  const { projectId } = route.params;
  const { theme } = useTheme();
  const [project, setProject] = useState<Project | null>(null);
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>(ProjectType.SELF);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const projectService = new ProjectService();

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    try {
      setLoading(true);
      const projectData = await projectService.getProject(projectId);
      
      if (projectData) {
        setProject(projectData);
        setName(projectData.name);
        setProjectType(projectData.type);
      } else {
        Alert.alert('Error', 'No se encontró el proyecto', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }
    } catch (error) {
      console.error('Error loading project:', error);
      Alert.alert('Error', 'No se pudo cargar el proyecto', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    // Validation
    if (!name.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre para el proyecto');
      return;
    }

    if (name.trim().length < 3) {
      Alert.alert('Error', 'El nombre debe tener al menos 3 caracteres');
      return;
    }

    try {
      setSaving(true);

      const result = await projectService.updateProject(projectId, {
        name: name.trim(),
        type: projectType,
      });

      if (result.success) {
        Alert.alert('Éxito', result.message, [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      console.error('Error updating project:', error);
      Alert.alert('Error', 'No se pudo actualizar el proyecto. Por favor intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (!project) return;

    Alert.alert(
      'Eliminar proyecto',
      `¿Estás seguro de que quieres eliminar "${project.name}"? Esta acción no se puede deshacer y se perderán todas las respuestas y archivos asociados.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const result = await projectService.deleteProject(projectId);
            if (result.success) {
              Alert.alert('Éxito', result.message, [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'ProjectsList' }],
                    });
                  },
                },
              ]);
            } else {
              Alert.alert('Error', result.message);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <ThemedText style={styles.loadingText}>Cargando proyecto...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (!project) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={theme.colors.error} />
          <ThemedText size="xl" style={styles.errorText}>
            Proyecto no encontrado
          </ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Name Input */}
        <View style={styles.section}>
          <ThemedText size="lg" style={styles.sectionTitle}>
            Nombre del proyecto
          </ThemedText>
          <ThemedCard style={styles.inputCard}>
            <TextInput
              style={[styles.input, { color: theme.colors.text }]}
              placeholder="Nombre del proyecto"
              placeholderTextColor={theme.colors.textSecondary}
              value={name}
              onChangeText={setName}
              maxLength={100}
            />
          </ThemedCard>
          <ThemedText style={styles.charCount}>
            {name.length}/100 caracteres
          </ThemedText>
        </View>

        {/* Project Type Selector */}
        <View style={styles.section}>
          <ThemedText size="lg" style={styles.sectionTitle}>
            Tipo de proyecto
          </ThemedText>
          <View style={styles.typeGrid}>
            {PROJECT_TYPES.map((type) => (
              <TouchableOpacity
                key={type.value}
                style={[
                  styles.typeCard,
                  { borderColor: projectType === type.value ? theme.colors.primary : theme.colors.border },
                  { backgroundColor: projectType === type.value ? theme.colors.primary + '10' : theme.colors.card },
                ]}
                onPress={() => setProjectType(type.value)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={type.icon}
                  size={32}
                  color={projectType === type.value ? theme.colors.primary : theme.colors.textSecondary}
                />
                <ThemedText
                  style={[
                    styles.typeLabel,
                    { color: projectType === type.value ? theme.colors.primary : theme.colors.text },
                  ]}
                >
                  {type.label.es}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Project Info */}
        <ThemedCard style={styles.infoCard}>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Idioma:</ThemedText>
            <ThemedText style={styles.infoValue}>
              {project.language === 'es-ES' ? 'Español 🇪🇸' : 'English 🇺🇸'}
            </ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Creado:</ThemedText>
            <ThemedText style={styles.infoValue}>
              {new Date(project.createdAt).toLocaleDateString()}
            </ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Última actualización:</ThemedText>
            <ThemedText style={styles.infoValue}>
              {new Date(project.updatedAt).toLocaleDateString()}
            </ThemedText>
          </View>
        </ThemedCard>

        {/* Save Button */}
        <ThemedButton
          title={saving ? 'Guardando...' : 'Guardar cambios'}
          onPress={handleSave}
          variant="primary"
          disabled={saving || !name.trim()}
          style={styles.button}
        />

        {/* Delete Button */}
        <ThemedButton
          title="Eliminar proyecto"
          onPress={handleDelete}
          variant="outline"
          style={[styles.button, { borderColor: theme.colors.error }]}
        />
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    marginTop: 16,
    textAlign: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  inputCard: {
    padding: 0,
  },
  input: {
    padding: 16,
    fontSize: 16,
    minHeight: 56,
  },
  charCount: {
    textAlign: 'right',
    fontSize: 12,
    marginTop: 8,
    opacity: 0.6,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  typeCard: {
    width: '30%',
    aspectRatio: 1,
    margin: 8,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  typeLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  infoCard: {
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontWeight: '600',
  },
  infoValue: {
    opacity: 0.7,
  },
  button: {
    width: '100%',
    marginBottom: 12,
  },
});



