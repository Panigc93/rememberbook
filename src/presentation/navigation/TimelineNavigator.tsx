import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@infrastructure/theme';
import { TimelineStackParamList } from './types';
import { TimelineScreen } from '../screens/timeline';

const Stack = createNativeStackNavigator<TimelineStackParamList>();

export const TimelineNavigator: React.FC = () => {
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
        name="Timeline"
        component={TimelineScreen}
        options={{ title: 'Línea de tiempo' }}
      />
    </Stack.Navigator>
  );
};
