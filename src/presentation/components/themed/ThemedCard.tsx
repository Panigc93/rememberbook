import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '@infrastructure/theme';

interface ThemedCardProps extends ViewProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: boolean;
}

export const ThemedCard: React.FC<ThemedCardProps> = ({
  padding = 'md',
  shadow = true,
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'sm':
        return theme.spacing.sm;
      case 'lg':
        return theme.spacing.lg;
      case 'md':
      default:
        return theme.spacing.md;
    }
  };

  const shadowStyle = shadow
    ? {
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }
    : {};

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.borderRadius.md,
          padding: getPadding(),
          borderWidth: 1,
          borderColor: theme.colors.borderLight,
        },
        shadowStyle,
        style,
      ]}
      {...props}
    />
  );
};
