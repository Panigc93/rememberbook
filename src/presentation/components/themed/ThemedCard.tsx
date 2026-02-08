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
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
      }
    : {};

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: 24, // More rounded
          padding: getPadding(),
          borderWidth: 0, // Remove border for cleaner look
        },
        shadowStyle,
        style,
      ]}
      {...props}
    />
  );
};
