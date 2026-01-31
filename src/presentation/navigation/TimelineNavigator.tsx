import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TimelineStackParamList } from './types';
import { TimelineScreen } from '../screens/timeline';

const Stack = createNativeStackNavigator<TimelineStackParamList>();

export const TimelineNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Timeline"
        component={TimelineScreen}
        options={{ title: 'Línea de tiempo' }}
      />
    </Stack.Navigator>
  );
};
