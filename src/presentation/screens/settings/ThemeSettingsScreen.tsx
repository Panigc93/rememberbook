import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { Theme } from '@domain/types/enums';

type Props = NativeStackScreenProps<SettingsStackParamList, 'ThemeSettings'>;

interface ThemeOption {
  mode: Theme;
  icon: string;
  titleKey: string;
  descriptionKey: string;
}

const themeOptions: ThemeOption[] = [
  {
    mode: Theme.LIGHT,
    icon: 'white-balance-sunny',
    titleKey: 'settings.lightTheme',
    descriptionKey: 'settings.lightThemeDescription',
  },
  {
    mode: Theme.DARK,
    icon: 'moon-waning-crescent',
    titleKey: 'settings.darkTheme',
    descriptionKey: 'settings.darkThemeDescription',
  },
  {
    mode: Theme.SYSTEM,
    icon: 'cog-outline',
    titleKey: 'settings.systemTheme',
    descriptionKey: 'settings.systemThemeDescription',
  },
];

export const ThemeSettingsScreen: React.FC<Props> = () => {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { t } = useTranslation();

  const handleThemeChange = async (mode: Theme) => {
    await setThemeMode(mode);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText size="sm" variant="secondary" style={styles.description}>
          {t('settings.themeDescription')}
        </ThemedText>

        {themeOptions.map((option) => {
          const isSelected = themeMode === option.mode;

          return (
            <TouchableOpacity
              key={option.mode}
              style={[
                styles.option,
                {
                  backgroundColor: theme.colors.card,
                  borderWidth: isSelected ? 2 : 1,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => handleThemeChange(option.mode)}
            >
              <View style={styles.optionLeft}>
                <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
                  <MaterialCommunityIcons
                    name={option.icon as any}
                    size={32}
                    color={theme.colors.primary}
                  />
                </View>
                <View style={styles.optionText}>
                  <ThemedText size="md" weight="semibold">
                    {t(option.titleKey)}
                  </ThemedText>
                  <ThemedText size="sm" variant="secondary">
                    {t(option.descriptionKey)}
                  </ThemedText>
                </View>
              </View>
              {isSelected && (
                <MaterialCommunityIcons
                  name="check-circle"
                  size={24}
                  color={theme.colors.primary}
                />
              )}
            </TouchableOpacity>
          );
        })}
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
  description: {
    marginBottom: 20,
    lineHeight: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
});
