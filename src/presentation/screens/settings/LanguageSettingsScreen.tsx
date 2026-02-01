import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<SettingsStackParamList, 'LanguageSettings'>;

interface LanguageOption {
  code: 'es' | 'en';
  name: string;
  nativeName: string;
  flag: string;
}

const languages: LanguageOption[] = [
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
];

export const LanguageSettingsScreen: React.FC<Props> = () => {
  const { theme } = useTheme();
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const handleLanguageChange = async (languageCode: string) => {
    try {
      await i18n.changeLanguage(languageCode);
      // Save preference to AsyncStorage
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('user_language', languageCode);
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText size="sm" variant="secondary" style={styles.description}>
          {t('settings.languageDescription')}
        </ThemedText>

        {languages.map((language) => {
          const isSelected = currentLanguage === language.code;
          
          return (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.option,
                {
                  backgroundColor: theme.colors.card,
                  borderWidth: isSelected ? 2 : 1,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => handleLanguageChange(language.code)}
            >
              <View style={styles.optionLeft}>
                <ThemedText size="xxl" style={styles.flag}>
                  {language.flag}
                </ThemedText>
                <View style={styles.optionText}>
                  <ThemedText size="md" weight="semibold">
                    {language.nativeName}
                  </ThemedText>
                  <ThemedText size="sm" variant="secondary">
                    {language.name}
                  </ThemedText>
                </View>
              </View>
              {isSelected && (
                <View
                  style={[
                    styles.checkmark,
                    { backgroundColor: theme.colors.primary },
                  ]}
                >
                  <ThemedText size="md" style={{ color: '#fff' }}>
                    ✓
                  </ThemedText>
                </View>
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
  flag: {
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
