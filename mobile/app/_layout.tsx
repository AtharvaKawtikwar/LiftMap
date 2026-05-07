import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { AuthProvider } from '@/contexts/AuthContext';
import { WorkoutProvider } from '@/contexts/WorkoutContext';
import { palette } from '@/src/theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(palette.background).catch(() => null);
  }, []);

  const navigationTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: palette.orange,
      background: palette.background,
      card: palette.surface,
      text: palette.text,
      border: palette.border,
      notification: palette.green,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <AuthProvider>
        <WorkoutProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: palette.background },
              animation: 'fade_from_bottom',
            }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="auth/login" />
            <Stack.Screen name="auth/signup" />
            <Stack.Screen name="workout/start" />
            <Stack.Screen name="workout/log" />
            <Stack.Screen name="workout/recap" />
            <Stack.Screen name="workout/[sessionId]/log" />
            <Stack.Screen name="workout/[sessionId]/recap" />
            <Stack.Screen name="workout/[sessionId]/share" />
          </Stack>
        </WorkoutProvider>
      </AuthProvider>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
