import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@infrastructure/theme';
import { ProjectsStackParamList } from './types';
import {
  ProjectsListScreen,
  CreateProjectScreen,
  EditProjectScreen,
} from '../screens/projects';
import {
  SectionsScreen,
  QuestionsListScreen,
  CreateQuestionScreen,
} from '../screens/sections';
import {
  AnswerDetailScreen,
  EditAnswerScreen,
} from '../screens/answers';

const Stack = createNativeStackNavigator<ProjectsStackParamList>();

export const ProjectsNavigator: React.FC = () => {
  const { theme } = useTheme();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        animation: 'slide_from_right',
        animationDuration: 300,
        presentation: 'card',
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
        name="ProjectsList"
        component={ProjectsListScreen}
        options={{ title: 'Mis Proyectos' }}
      />
      <Stack.Screen
        name="CreateProject"
        component={CreateProjectScreen}
        options={{ title: 'Crear proyecto' }}
      />
      <Stack.Screen
        name="EditProject"
        component={EditProjectScreen}
        options={{ title: 'Editar proyecto' }}
      />
      <Stack.Screen
        name="Sections"
        component={SectionsScreen}
        options={{ title: 'Secciones' }}
      />
      <Stack.Screen
        name="QuestionsList"
        component={QuestionsListScreen}
        options={{ title: 'Preguntas' }}
      />
      <Stack.Screen
        name="CreateQuestion"
        component={CreateQuestionScreen}
        options={{ title: 'Crear pregunta' }}
      />
      <Stack.Screen
        name="AnswerDetail"
        component={AnswerDetailScreen}
        options={{ title: 'Responder' }}
      />
      <Stack.Screen
        name="EditAnswer"
        component={EditAnswerScreen}
        options={{ title: 'Editar respuesta' }}
      />
    </Stack.Navigator>
  );
};
