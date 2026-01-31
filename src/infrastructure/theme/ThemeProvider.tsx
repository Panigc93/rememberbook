import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Theme as ThemeEnum } from '@domain/types/enums';
import { SettingsRepository } from '@data/repositories';
import {
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  LIGHT_COLORS,
  DARK_COLORS,
  DEFAULT_ACCENT_COLOR,
} from './constants';
import { AppTheme, ThemeContextValue } from './types';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeEnum>(ThemeEnum.SYSTEM);
  const [accentColor, setAccentColorState] = useState<string>(DEFAULT_ACCENT_COLOR);
  const [isLoading, setIsLoading] = useState(true);

  const settingsRepo = new SettingsRepository();

  // Load theme preferences from database
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const settings = await settingsRepo.get();
        setThemeModeState(settings.theme);
        setAccentColorState(settings.accentColor);
      } catch (error) {
        console.error('Error loading theme settings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // Determine effective theme (resolve SYSTEM to light/dark)
  const getEffectiveTheme = (): 'light' | 'dark' => {
    if (themeMode === ThemeEnum.SYSTEM) {
      return systemColorScheme === 'dark' ? 'dark' : 'light';
    }
    return themeMode === ThemeEnum.DARK ? 'dark' : 'light';
  };

  const effectiveTheme = getEffectiveTheme();
  const isDark = effectiveTheme === 'dark';

  // Build theme object
  const theme: AppTheme = {
    mode: themeMode,
    colors: isDark ? DARK_COLORS(accentColor) : LIGHT_COLORS(accentColor),
    spacing: SPACING,
    typography: TYPOGRAPHY,
    borderRadius: BORDER_RADIUS,
  };

  const setThemeMode = async (mode: ThemeEnum) => {
    try {
      await settingsRepo.update({ theme: mode });
      setThemeModeState(mode);
    } catch (error) {
      console.error('Error updating theme mode:', error);
      throw error;
    }
  };

  const setAccentColor = async (color: string) => {
    try {
      await settingsRepo.update({ accentColor: color });
      setAccentColorState(color);
    } catch (error) {
      console.error('Error updating accent color:', error);
      throw error;
    }
  };

  const value: ThemeContextValue = {
    theme,
    themeMode,
    accentColor,
    setThemeMode,
    setAccentColor,
    isDark,
  };

  if (isLoading) {
    return null; // Or a loading splash screen
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
