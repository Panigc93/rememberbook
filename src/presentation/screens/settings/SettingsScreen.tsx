import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const settingsOptions = [
    {
      id: 'license',
      title: t('settings.license'),
      subtitle: t('settings.licenseSubtitle'),
      icon: '🔑',
      onPress: () => navigation.navigate('LicenseStatus'),
    },
    {
      id: 'notifications',
      title: t('settings.notifications'),
      subtitle: t('settings.notificationsSubtitle'),
      icon: '🔔',
      onPress: () => navigation.navigate('NotificationSettings'),
    },
    {
      id: 'language',
      title: t('settings.language'),
      subtitle: t('settings.languageSubtitle'),
      icon: '🌐',
      onPress: () => navigation.navigate('LanguageSettings'),
    },
    {
      id: 'theme',
      title: t('settings.theme'),
      subtitle: t('settings.themeSubtitle'),
      icon: '🎨',
      onPress: () => navigation.navigate('ThemeSettings'),
    },
    {
      id: 'export',
      title: t('export.title'),
      subtitle: t('settings.exportImportSubtitle'),
      icon: '📤',
      onPress: () => navigation.navigate('Export'),
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {settingsOptions.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.option,
              {
                backgroundColor: theme.colors.card,
                borderBottomWidth: index < settingsOptions.length - 1 ? 1 : 0,
                borderBottomColor: theme.colors.border,
              },
            ]}
            onPress={option.onPress}
          >
            <View style={styles.optionLeft}>
              <ThemedText size="xxl" style={styles.icon}>
                {option.icon}
              </ThemedText>
              <View style={styles.optionText}>
                <ThemedText size="md" weight="semibold">
                  {option.title}
                </ThemedText>
                <ThemedText size="sm" variant="secondary" style={styles.subtitle}>
                  {option.subtitle}
                </ThemedText>
              </View>
            </View>
            <ThemedText variant="secondary">›</ThemedText>
          </TouchableOpacity>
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
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
  subtitle: {
    marginTop: 4,
  },
});
