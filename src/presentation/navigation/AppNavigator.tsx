import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { OnboardingNavigator } from './OnboardingNavigator';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';
import { useTheme } from '@infrastructure/theme';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { LicenseStatus } from '@domain/types/enums';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator<RootStackParamList>();
const ONBOARDING_KEY = '@onboarding_completed';

export const AppNavigator: React.FC = () => {
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [hasLicense, setHasLicense] = useState(false);

  useEffect(() => {
    checkAppStatus();
  }, []);

  const checkAppStatus = async () => {
    try {
      // Check if onboarding was completed
      const onboardingStatus = await AsyncStorage.getItem(ONBOARDING_KEY);
      const completedOnboarding = onboardingStatus === 'true';

      // Check license status
      const licenseService = new LicenseService();
      const license = await licenseService.checkLicense();
      const hasValidLicense =
        license.status === LicenseStatus.TRIAL || license.status === LicenseStatus.FULL;

      setHasCompletedOnboarding(completedOnboarding);
      setHasLicense(hasValidLicense);
    } catch (error) {
      console.error('Error checking app status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return null; // Or a loading splash screen
  }

  const initialRouteName = !hasCompletedOnboarding || !hasLicense ? 'Onboarding' : 'Main';

  return (
    <NavigationContainer
      theme={{
        dark: theme.mode === 'dark',
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.primary,
        },
        fonts: {
          regular: { fontFamily: 'System', fontWeight: '400' },
          medium: { fontFamily: 'System', fontWeight: '500' },
          bold: { fontFamily: 'System', fontWeight: '700' },
          heavy: { fontFamily: 'System', fontWeight: '900' },
        },
      }}
    >
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Main" component={MainNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
