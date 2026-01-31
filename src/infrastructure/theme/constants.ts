import { ThemeColors, ThemeSpacing, ThemeTypography, ThemeBorderRadius } from './types';

// Spacing scale (8px base)
export const SPACING: ThemeSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Typography scale
export const TYPOGRAPHY: ThemeTypography = {
  fontFamily: 'System',
  fontFamilyBold: 'System',

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },

  lineHeight: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 40,
    xxxl: 48,
  },

  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

// Border radius scale
export const BORDER_RADIUS: ThemeBorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// Predefined accent colors
export const ACCENT_COLORS = {
  blue: '#007AFF',
  purple: '#AF52DE',
  pink: '#FF2D55',
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  green: '#34C759',
  teal: '#5AC8FA',
  indigo: '#5856D6',
};

export const DEFAULT_ACCENT_COLOR = ACCENT_COLORS.blue;

// Helper to generate accent color variants
export const getAccentColorVariants = (baseColor: string) => {
  // Simple lightening/darkening (in production, use a color manipulation library)
  return {
    primary: baseColor,
    primaryLight: baseColor + '33', // 20% opacity
    primaryDark: baseColor + 'CC', // 80% opacity
  };
};

// Light theme colors
export const LIGHT_COLORS = (accentColor: string): ThemeColors => ({
  background: '#FFFFFF',
  backgroundSecondary: '#F2F2F7',
  surface: '#FFFFFF',
  surfaceSecondary: '#F9F9F9',

  text: '#000000',
  textSecondary: '#3C3C43',
  textTertiary: '#8E8E93',
  textInverse: '#FFFFFF',

  border: '#C6C6C8',
  borderLight: '#E5E5EA',

  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',

  ...getAccentColorVariants(accentColor),

  card: '#FFFFFF',
  shadow: '#00000029',
  overlay: '#00000080',
  disabled: '#D1D1D6',
  placeholder: '#C7C7CC',
});

// Dark theme colors
export const DARK_COLORS = (accentColor: string): ThemeColors => ({
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  surface: '#1C1C1E',
  surfaceSecondary: '#2C2C2E',

  text: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#8E8E93',
  textInverse: '#000000',

  border: '#38383A',
  borderLight: '#48484A',

  success: '#32D74B',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#0A84FF',

  ...getAccentColorVariants(accentColor),

  card: '#1C1C1E',
  shadow: '#FFFFFF29',
  overlay: '#FFFFFF40',
  disabled: '#48484A',
  placeholder: '#48484A',
});
