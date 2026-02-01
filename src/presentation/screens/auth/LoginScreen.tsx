import React, { useState } from 'react';
import { ThemedView, ThemedText, ThemedButton, ThemedCard } from '@presentation/components/themed';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@presentation/navigation/types';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { t } = useTranslation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(t('auth.error'), t('auth.fillAllFields'));
      return;
    }

    if (!email.includes('@')) {
      Alert.alert(t('auth.error'), t('auth.invalidEmail'));
      return;
    }

    setLoading(true);
    
    // TODO: Implement actual authentication
    // For now, just simulate login
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        t('auth.comingSoon'),
        t('auth.authComingSoonMessage'),
        [{ text: t('common.ok') }]
      );
    }, 1000);
  };

  const handleForgotPassword = () => {
    Alert.alert(
      t('auth.comingSoon'),
      t('auth.forgotPasswordComingSoon'),
      [{ text: t('common.ok') }]
    );
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText size="xxxl" weight="bold" style={styles.title}>
          {t('auth.welcome')}
        </ThemedText>
        <ThemedText size="md" variant="secondary" style={styles.subtitle}>
          {t('auth.loginSubtitle')}
        </ThemedText>

        <ThemedCard style={styles.card}>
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

          <TouchableOpacity 
            onPress={handleForgotPassword}
            style={styles.forgotPassword}
          >
            <ThemedText size="sm" style={{ color: theme.colors.primary }}>
              {t('auth.forgotPassword')}
            </ThemedText>
          </TouchableOpacity>

          <ThemedButton
            title={t('auth.login')}
            onPress={handleLogin}
            loading={loading}
            fullWidth
            style={styles.loginButton}
          />
        </ThemedCard>

        <ThemedView style={styles.registerContainer}>
          <ThemedText size="sm" variant="secondary">
            {t('auth.noAccount')}{' '}
          </ThemedText>
          <TouchableOpacity onPress={handleRegister}>
            <ThemedText size="sm" weight="semibold" style={{ color: theme.colors.primary }}>
              {t('auth.register')}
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
    paddingTop: 60,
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
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 12,
    marginBottom: 24,
  },
  loginButton: {
    marginTop: 8,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});
