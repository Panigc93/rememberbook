import React from 'react';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ThemedView style={styles.container}>
      <ThemedText size="xxxl" weight="bold" style={styles.title}>
        Cuéntame Tu Historia
      </ThemedText>
      <ThemedText size="lg" variant="secondary" style={styles.subtitle}>
        Preserva los recuerdos más valiosos de tu familia
      </ThemedText>
      <ThemedButton
        title="Comenzar"
        onPress={() => navigation.navigate('BookCheck')}
        style={styles.button}
        fullWidth
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 48,
  },
  button: {
    marginTop: 24,
  },
});
