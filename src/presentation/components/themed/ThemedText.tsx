import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '@infrastructure/theme';

interface ThemedTextProps extends TextProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'inverse';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export const ThemedText: React.FC<ThemedTextProps> = ({
  variant = 'primary',
  size = 'md',
  weight = 'regular',
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const color =
    variant === 'primary'
      ? theme.colors.text
      : variant === 'secondary'
      ? theme.colors.textSecondary
      : variant === 'tertiary'
      ? theme.colors.textTertiary
      : theme.colors.textInverse;

  const fontSize = theme.typography.fontSize[size];
  const lineHeight = theme.typography.lineHeight[size];
  const fontWeight = theme.typography.fontWeight[weight];

  return (
    <Text
      style={[
        {
          color,
          fontSize,
          lineHeight,
          fontWeight,
        },
        style,
      ]}
      {...props}
    />
  );
};
