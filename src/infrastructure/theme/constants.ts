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

// Typography scale (Modern sans-serif)
export const TYPOGRAPHY: ThemeTypography = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  fontFamilyBold: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',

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

// Border radius scale (More rounded for modern design)
export const BORDER_RADIUS: ThemeBorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  full: 9999,
};

// Predefined accent colors
export const ACCENT_COLORS = {
  orange: '#FF6B35', // Primary orange for the new theme
  orangeLight: '#FF8C42',
  orangeDark: '#E85A28',
  blue: '#007AFF',
  purple: '#AF52DE',
  pink: '#FF2D55',
  red: '#FF3B30',
  yellow: '#FFCC00',
  green: '#34C759',
  teal: '#5AC8FA',
  indigo: '#5856D6',
};

export const DEFAULT_ACCENT_COLOR = ACCENT_COLORS.orange;

// Helper to generate accent color variants
export const getAccentColorVariants = (baseColor: string) => {
  // Simple lightening/darkening (in production, use a color manipulation library)
  return {
    primary: baseColor,
    primaryLight: baseColor + '33', // 20% opacity
    primaryDark: baseColor + 'CC', // 80% opacity
  };
};

// Light theme colors (Dark brown base with orange cards)
export const LIGHT_COLORS = (accentColor: string): ThemeColors => ({
  background: '#0D0505', // Very dark brown background (less red)
  backgroundSecondary: '#1A0F0F', // Slightly lighter brown
  surface: '#FF6B35', // Orange surfaces
  surfaceSecondary: '#FF8C42', // Light orange

  text: '#FFFFFF', // White text on dark background
  textSecondary: '#E8DED2', // Warm light beige
  textTertiary: '#B89B8A', // Medium beige
  textInverse: '#0D0505', // Dark brown on light backgrounds

  border: '#FFFFFF', // White borders for contrast
  borderLight: 'rgba(255, 255, 255, 0.5)', // Semi-transparent white

  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#FF6B35',

  ...getAccentColorVariants(accentColor),

  card: '#FF6B35', // Orange cards
  shadow: '#0D050580',
  overlay: '#0D0505CC',
  disabled: '#4A3030',
  placeholder: '#B89B8A',
});

// Dark theme colors (Deep brown base with orange accents)
export const DARK_COLORS = (accentColor: string): ThemeColors => ({
  background: '#0D0505', // Very dark brown (less red)
  backgroundSecondary: '#1A0F0F',
  surface: '#FF6B35', // Orange surfaces like light theme
  surfaceSecondary: '#FF8C42',

  text: '#FFFFFF',
  textSecondary: '#E8DED2',
  textTertiary: '#B89B8A',
  textInverse: '#0D0505',

  border: '#FFFFFF',
  borderLight: 'rgba(255, 255, 255, 0.5)',

  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#FF6B35',

  ...getAccentColorVariants(accentColor),

  card: '#3D1515',
  shadow: '#00000066',
  overlay: '#000000CC',
  disabled: '#5D3030',
  placeholder: '#6D4040',
});
