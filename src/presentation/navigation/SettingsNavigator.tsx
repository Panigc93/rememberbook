import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@infrastructure/theme';
import { SettingsStackParamList } from './types';
import { 
  SettingsScreen, 
  NotificationSettingsScreen,
  LanguageSettingsScreen,
  ThemeSettingsScreen,
  LicenseStatusScreen
} from '../screens/settings';
import { ExportScreen, ImportScreen } from '../screens/export';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export const SettingsNavigator: React.FC = () => {
  const { theme } = useTheme();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          color: theme.colors.text,
        },
      }}
    >
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Configuración' }}
      />
      <Stack.Screen
        name="NotificationSettings"
        component={NotificationSettingsScreen}
        options={{ title: 'Notificaciones' }}
      />
      <Stack.Screen
        name="LanguageSettings"
        component={LanguageSettingsScreen}
        options={{ title: 'Idioma' }}
      />
      <Stack.Screen
        name="ThemeSettings"
        component={ThemeSettingsScreen}
        options={{ title: 'Tema' }}
      />
      <Stack.Screen
        name="LicenseStatus"
        component={LicenseStatusScreen}
        options={{ title: 'Licencia' }}
      />
      <Stack.Screen
        name="Export"
        component={ExportScreen}
        options={{ title: 'Exportar' }}
      />
      <Stack.Screen
        name="Import"
        component={ImportScreen}
        options={{ title: 'Importar' }}
      />
    </Stack.Navigator>
  );
};
