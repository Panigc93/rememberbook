import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { useTheme, THEME_ICONS } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const settingsOptions = [
    {
      id: 'license',
      title: t('settings.license'),
      subtitle: t('settings.licenseSubtitle'),
      icon: THEME_ICONS.license,
      onPress: () => navigation.navigate('LicenseStatus'),
    },
    {
      id: 'notifications',
      title: t('settings.notifications'),
      subtitle: t('settings.notificationsSubtitle'),
      icon: THEME_ICONS.notifications,
      onPress: () => navigation.navigate('NotificationSettings'),
    },
    {
      id: 'language',
      title: t('settings.language'),
      subtitle: t('settings.languageSubtitle'),
      icon: THEME_ICONS.language,
      onPress: () => navigation.navigate('LanguageSettings'),
    },
    {
      id: 'theme',
      title: t('settings.theme'),
      subtitle: t('settings.themeSubtitle'),
      icon: THEME_ICONS.theme,
      onPress: () => navigation.navigate('ThemeSettings'),
    },
    {
      id: 'export',
      title: t('export.title'),
      subtitle: t('settings.exportImportSubtitle'),
      icon: THEME_ICONS.export,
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
                marginBottom: 12,
              },
            ]}
            onPress={option.onPress}
          >
            <View style={styles.optionLeft}>
              <View style={[styles.iconContainer, { backgroundColor: 'rgba(13, 5, 5, 0.5)' }]}>
                <MaterialCommunityIcons
                  name={option.icon}
                  size={24}
                  color="#FFFFFF"
                />
              </View>
              <View style={styles.optionText}>
                <ThemedText size="md" weight="semibold" style={{ color: '#FFFFFF' }}>
                  {option.title}
                </ThemedText>
                <ThemedText size="sm" variant="secondary" style={[styles.subtitle, { color: 'rgba(255, 255, 255, 0.8)' }]}>
                  {option.subtitle}
                </ThemedText>
              </View>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="rgba(255, 255, 255, 0.6)"
            />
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
    borderRadius: 20,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
  subtitle: {
    marginTop: 4,
  },
});
