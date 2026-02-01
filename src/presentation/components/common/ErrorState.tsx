import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';

interface ErrorStateProps {
  icon?: string;
  title: string;
  message: string;
  actionLabel?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  icon = '⚠️',
  title,
  message,
  actionLabel = 'Reintentar',
  onRetry,
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: theme.colors.error + '15' },
        ]}
      >
        <ThemedText size="xxl" style={styles.icon}>
          {icon}
        </ThemedText>
      </View>
      <ThemedText size="xl" weight="bold" style={styles.title}>
        {title}
      </ThemedText>
      <ThemedText variant="secondary" style={styles.message}>
        {message}
      </ThemedText>
      {onRetry && (
        <ThemedButton
          title={actionLabel}
          onPress={onRetry}
          variant="outline"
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
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 48,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  button: {
    minWidth: 160,
  },
});
