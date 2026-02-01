import React, { useState } from 'react';
import { ThemedView, ThemedText, ThemedButton, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@presentation/navigation/types';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { t } = useTranslation();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert(t('auth.error'), t('auth.fillAllFields'));
      return;
    }

    if (!email.includes('@')) {
      Alert.alert(t('auth.error'), t('auth.invalidEmail'));
      return;
    }

    if (password.length < 6) {
      Alert.alert(t('auth.error'), t('auth.passwordTooShort'));
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(t('auth.error'), t('auth.passwordsDoNotMatch'));
      return;
    }

    setLoading(true);
    
    // TODO: Implement actual registration
    // For now, just simulate registration
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        t('auth.comingSoon'),
        t('auth.authComingSoonMessage'),
        [{ text: t('common.ok') }]
      );
    }, 1000);
  };

  const handleLogin = () => {
    navigation.goBack();
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText size="xxxl" weight="bold" style={styles.title}>
          {t('auth.createAccount')}
        </ThemedText>
        <ThemedText size="md" variant="secondary" style={styles.subtitle}>
          {t('auth.registerSubtitle')}
        </ThemedText>

        <ThemedCard style={styles.card}>
          <ThemedText size="sm" weight="semibold" style={styles.label}>
            {t('auth.name')}
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder={t('auth.namePlaceholder')}
            placeholderTextColor={theme.colors.placeholder}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="name"
            editable={!loading}
          />

          <ThemedText size="sm" weight="semibold" style={styles.label}>
            {t('auth.email')}
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder={t('auth.emailPlaceholder')}
            placeholderTextColor={theme.colors.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            editable={!loading}
          />

          <ThemedText size="sm" weight="semibold" style={styles.label}>
            {t('auth.password')}
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder={t('auth.passwordPlaceholder')}
            placeholderTextColor={theme.colors.placeholder}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
            editable={!loading}
          />

          <ThemedText size="sm" weight="semibold" style={styles.label}>
            {t('auth.confirmPassword')}
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder={t('auth.confirmPasswordPlaceholder')}
            placeholderTextColor={theme.colors.placeholder}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            autoCapitalize="none"
            editable={!loading}
          />

          <ThemedButton
            title={t('auth.register')}
            onPress={handleRegister}
            loading={loading}
            fullWidth
            style={styles.registerButton}
          />
        </ThemedCard>

        <ThemedView style={styles.loginContainer}>
          <ThemedText size="sm" variant="secondary">
            {t('auth.alreadyHaveAccount')}{' '}
          </ThemedText>
          <TouchableOpacity onPress={handleLogin}>
            <ThemedText size="sm" weight="semibold" style={{ color: theme.colors.primary }}>
              {t('auth.login')}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 40,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    padding: 20,
  },
  label: {
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  registerButton: {
    marginTop: 24,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});
