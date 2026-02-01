import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, ActivityIndicator } from 'react-native';
import { Platform } from 'react-native';
import './src/infrastructure/i18n'; // Initialize i18n
import { ThemeProvider } from './src/infrastructure/theme';
import { AppNavigator } from './src/presentation/navigation';
import { initializeDatabase } from './src/data/database/init';

export default function App() {
  const [error, setError] = useState<Error | null>(null);
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    console.log('[App] Starting database setup...');
    const setupDatabase = async () => {
      try {
        if (Platform.OS !== 'web') {
          console.log('[App] Platform is native, initializing database...');
          await initializeDatabase();
          console.log('[App] Database initialization completed');
        } else {
          console.log('[App] Platform is web, skipping database initialization');
        }
        console.log('[App] Setting isDbReady to true');
        setIsDbReady(true);
      } catch (err) {
        console.error('[App] Failed to initialize database:', err);
        setError(err as Error);
      }
    };

    setupDatabase();
  }, []);

  console.log('[App] Render - isDbReady:', isDbReady, 'error:', error, 'platform:', Platform.OS);

  if (error) {
    console.log('[App] Rendering error screen');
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

  if (!isDbReady && Platform.OS !== 'web') {
    console.log('[App] Rendering loading screen');
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 16, fontSize: 16, color: '#666' }}>
          Inicializando base de datos...
        </Text>
      </View>
    );
  }

  console.log('[App] Rendering ThemeProvider and AppNavigator');
  try {
    return (
      <ThemeProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </ThemeProvider>
    );
  } catch (err) {
    console.error('[App] Error rendering app:', err);
    setError(err as Error);
    return null;
  }
}
