import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import './src/infrastructure/i18n'; // Initialize i18n
import { ThemeProvider } from './src/infrastructure/theme';
import { AppNavigator } from './src/presentation/navigation';

export default function App() {
  const [error, setError] = React.useState<Error | null>(null);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' }}>
        <Text style={{ fontSize: 18, color: 'red', textAlign: 'center', marginBottom: 10 }}>
          Error al iniciar la app:
        </Text>
        <Text style={{ fontSize: 14, color: '#333', textAlign: 'center' }}>
          {error.toString()}
        </Text>
      </View>
    );
  }

  try {
    return (
      <ThemeProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </ThemeProvider>
    );
  } catch (err) {
    setError(err as Error);
    return null;
  }
}
