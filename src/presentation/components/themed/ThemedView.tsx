import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '@infrastructure/theme';

interface ThemedViewProps extends ViewProps {
  variant?: 'background' | 'surface' | 'card';
}

export const ThemedView: React.FC<ThemedViewProps> = ({
  variant = 'background',
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const backgroundColor =
    variant === 'background'
      ? theme.colors.background
      : variant === 'surface'
      ? theme.colors.surface
      : theme.colors.card;

  return <View style={[{ backgroundColor }, style]} {...props} />;
};
