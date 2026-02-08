import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedView } from '@presentation/components/themed/ThemedView';
import { ThemedText } from '@presentation/components/themed/ThemedText';
import { ThemedButton } from '@presentation/components/themed/ThemedButton';
import { ThemedCard } from '@presentation/components/themed/ThemedCard';
import { ThemedImagePlaceholder } from '@presentation/components/themed/ThemedImagePlaceholder';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ProjectService } from '@domain/services/ProjectService';
import { ProjectType } from '@domain/types/enums';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'CreateProject'>;

const PROJECT_TYPES = [
  { value: ProjectType.MOTHER, label: { es: 'Madre', en: 'Mother' }, icon: THEME_ICONS.projectTypeMother },
  { value: ProjectType.FATHER, label: { es: 'Padre', en: 'Father' }, icon: THEME_ICONS.projectTypeFather },
  { value: ProjectType.GRANDFATHER, label: { es: 'Abuelo', en: 'Grandfather' }, icon: THEME_ICONS.projectTypeGrandfather },
  { value: ProjectType.GRANDMOTHER, label: { es: 'Abuela', en: 'Grandmother' }, icon: THEME_ICONS.projectTypeGrandmother },
  { value: ProjectType.SELF, label: { es: 'Yo mismo', en: 'Myself' }, icon: THEME_ICONS.projectTypeMyself },
  { value: ProjectType.OTHER, label: { es: 'Otro', en: 'Other' }, icon: THEME_ICONS.projectTypeOther },
];

const LANGUAGES = [
  { value: 'es-ES', label: 'Español', flag: '🇪🇸' },
  { value: 'en-US', label: 'English', flag: '🇺🇸' },
];

export const CreateProjectScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>(ProjectType.SELF);
  const [language, setLanguage] = useState<'es-ES' | 'en-US'>('es-ES');
  const [loading, setLoading] = useState(false);
  const projectService = new ProjectService();

  const handleSubmit = async () => {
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
      setLoading(true);

      // For MVP, we'll use userId = '1' (no auth yet)
      const userId = '1';

      const result = await projectService.createProject({
        name: name.trim(),
        type: projectType,
        language,
        userId,
      });

      if (result.success && result.project) {
        Alert.alert(
          'Éxito',
          'Proyecto creado exitosamente. Se han agregado 50 preguntas predefinidas.',
          [
            {
              text: 'Continuar',
              onPress: () => {
                navigation.reset({
                  index: 0,
                  routes: [
                    { name: 'ProjectsList' },
                    { name: 'Sections', params: { projectId: result.project!.id, projectName: result.project!.name } },
                  ],
                });
              },
            },
          ]
        );
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      console.error('Error creating project:', error);
      Alert.alert('Error', 'No se pudo crear el proyecto. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Name Input */}
        <View style={styles.section}>
          <ThemedText size="lg" style={styles.sectionTitle}>
            Nombre del proyecto
          </ThemedText>
          <ThemedText style={styles.sectionDescription}>
            ¿A quién pertenece esta historia?
          </ThemedText>
          <ThemedCard style={styles.inputCard}>
            <TextInput
              style={[styles.input, { color: theme.colors.text }]}
              placeholder="Ej: Historia de mi abuela María"
              placeholderTextColor={theme.colors.textSecondary}
              value={name}
              onChangeText={setName}
              maxLength={100}
              autoFocus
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
          <ThemedText style={styles.sectionDescription}>
            Selecciona la relación con la persona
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
                <ThemedImagePlaceholder iconName={type.icon} size="md" />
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

        {/* Language Selector */}
        <View style={styles.section}>
          <ThemedText size="lg" style={styles.sectionTitle}>
            Idioma de las preguntas
          </ThemedText>
          <ThemedText style={styles.sectionDescription}>
            Se incluirán 50 preguntas predefinidas en el idioma seleccionado
          </ThemedText>
          <View style={styles.languageContainer}>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang.value}
                style={[
                  styles.languageCard,
                  { borderColor: language === lang.value ? theme.colors.primary : theme.colors.border },
                  { backgroundColor: language === lang.value ? theme.colors.primary + '10' : theme.colors.card },
                ]}
                onPress={() => setLanguage(lang.value as 'es-ES' | 'en-US')}
                activeOpacity={0.7}
              >
                <ThemedText style={styles.languageFlag}>{lang.flag}</ThemedText>
                <ThemedText
                  style={[
                    styles.languageLabel,
                    { color: language === lang.value ? theme.colors.primary : theme.colors.text },
                  ]}
                >
                  {lang.label}
                </ThemedText>
                {language === lang.value && (
                  <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info Card */}
        <ThemedCard style={[styles.infoCard, { backgroundColor: theme.colors.primary + '10' }]}>
          <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
          <ThemedText style={styles.infoText}>
            Se crearán automáticamente 50 preguntas divididas en 5 secciones: Infancia, Adolescencia, Juventud, Edad Adulta y Reflexión.
          </ThemedText>
        </ThemedCard>

        {/* Submit Button */}
        <ThemedButton
          title={loading ? 'Creando proyecto...' : 'Crear proyecto'}
          onPress={handleSubmit}
          variant="primary"
          disabled={loading || !name.trim()}
          style={styles.submitButton}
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  sectionDescription: {
    marginBottom: 16,
    opacity: 0.7,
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
  languageContainer: {
    gap: 12,
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  languageFlag: {
    fontSize: 32,
    marginRight: 12,
  },
  languageLabel: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
  },
  submitButton: {
    width: '100%',
  },
});



