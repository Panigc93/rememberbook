import React from 'react';
import { ThemedView, ThemedText } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { ProjectsStackParamList } from '../../navigation/types';

type RouteType = RouteProp<ProjectsStackParamList, 'QuestionsList'>;

export const QuestionsListScreen: React.FC = () => {
  const route = useRoute<RouteType>();
  const { sectionName } = route.params;

  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xl" weight="bold">
        Preguntas: {sectionName}
      </ThemedText>
      <ThemedText variant="secondary" style={styles.text}>
        Lista de preguntas (se implementará en Task 2.4)
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  text: {
    marginTop: 16,
  },
});
