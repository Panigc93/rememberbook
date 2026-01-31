import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { ProjectsNavigator } from './ProjectsNavigator';
import { TimelineNavigator } from './TimelineNavigator';
import { SettingsNavigator } from './SettingsNavigator';
import { useTheme } from '@infrastructure/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
      }}
    >
      <Tab.Screen
        name="ProjectsTab"
        component={ProjectsNavigator}
        options={{
          title: 'Proyectos',
          tabBarIcon: () => null, // Icons will be added later
        }}
      />
      <Tab.Screen
        name="TimelineTab"
        component={TimelineNavigator}
        options={{
          title: 'Timeline',
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsNavigator}
        options={{
          title: 'Ajustes',
          tabBarIcon: () => null,
        }}
      />
    </Tab.Navigator>
  );
};
