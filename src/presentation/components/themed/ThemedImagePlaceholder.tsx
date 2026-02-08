import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@infrastructure/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ThemedImagePlaceholderProps {
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
}

export const ThemedImagePlaceholder: React.FC<ThemedImagePlaceholderProps> = ({
  iconName = 'image-outline',
  size = 'md',
  style,
}) => {
  const { theme } = useTheme();

  const getSize = () => {
    switch (size) {
      case 'sm':
        return { container: 60, icon: 24 };
      case 'md':
        return { container: 80, icon: 32 };
      case 'lg':
        return { container: 120, icon: 48 };
      case 'xl':
        return { container: 160, icon: 64 };
      default:
        return { container: 80, icon: 32 };
    }
  };

  const sizes = getSize();

  return (
    <View
      style={[
        styles.container,
        {
          width: sizes.container,
          height: sizes.container,
          backgroundColor: theme.colors.backgroundSecondary,
          borderRadius: theme.borderRadius.md,
          borderWidth: 2,
          borderColor: theme.colors.border,
          borderStyle: 'dashed',
        },
        style,
      ]}
    >
      <MaterialCommunityIcons
        name={iconName}
        size={sizes.icon}
        color={theme.colors.textTertiary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
