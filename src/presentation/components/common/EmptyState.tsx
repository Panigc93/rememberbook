import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondary?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  actionLabel,
  onAction,
  secondary = false,
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: theme.colors.primary + '15' },
        ]}
      >
        <ThemedText size="xxl" style={styles.icon}>
          {icon}
        </ThemedText>
      </View>
      <ThemedText size="xl" weight="bold" style={styles.title}>
        {title}
      </ThemedText>
      <ThemedText variant="secondary" style={styles.description}>
        {description}
      </ThemedText>
      {actionLabel && onAction && (
        <ThemedButton
          title={actionLabel}
          onPress={onAction}
          variant={secondary ? 'outline' : 'primary'}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 56,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  button: {
    minWidth: 200,
  },
});
