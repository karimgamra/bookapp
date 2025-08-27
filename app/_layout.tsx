import { useColorScheme } from '@/hooks/useColorScheme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import 'react-native-reanimated';

export default function RootLayout() {
  // Initialize QueryClient
  const [client] = useState(() => new QueryClient());
  const persister = createAsyncStoragePersister({
    storage: AsyncStorage,
  });

  // Load custom fonts
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Get color scheme (light or dark)
  const colorScheme = useColorScheme();

  // Handle font loading state
  if (!loaded && !error) {
    return null; // Show nothing or a loading screen while fonts are loading
  }

  if (error) {
    console.error('Font loading error:', error);
    // Optionally, return a fallback UI or handle the error
  }

  return (
    <PersistQueryClientProvider
      client={client}
      persistOptions={{ persister }}
    >
      <ThemeProvider value={colorScheme === 'light' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ headerShown: true, title: 'Not Found' }} />
        </Stack>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      </ThemeProvider>
    </PersistQueryClientProvider>
  );
}