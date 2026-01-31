import { useTranslation } from 'react-i18next';
import { SettingsRepository } from '@data/repositories';

const settingsRepo = new SettingsRepository();

export const useLanguage = () => {
  const { i18n, t } = useTranslation();

  const changeLanguage = async (language: 'es' | 'en') => {
    try {
      // Update i18n
      await i18n.changeLanguage(language);

      // Persist to database
      await settingsRepo.update({ language });

      console.log(`✓ Language changed to ${language}`);
    } catch (error) {
      console.error('Error changing language:', error);
      throw error;
    }
  };

  const getCurrentLanguage = (): 'es' | 'en' => {
    return i18n.language as 'es' | 'en';
  };

  return {
    t,
    currentLanguage: getCurrentLanguage(),
    changeLanguage,
  };
};
