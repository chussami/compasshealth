import { DefaultTheme, ThemeProvider, type Theme } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { Brand } from '@/constants/theme';
import { supabase } from '@/lib/supabase/client';
import { AuthProvider, useAuth } from '@/providers/auth-provider';
import { QueryProvider } from '@/providers/query-provider';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Single fixed brand theme (light) so navigation surfaces match the design system.
const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Brand.primary,
    background: Brand.background,
    card: Brand.card,
    text: Brand.textPrimary,
    border: Brand.border,
    notification: Brand.primary,
  },
};

function RootNavigator() {
  const { session, initializing } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const url = Linking.useURL();

  const onResetPassword = segments[0] === 'reset-password';

  // Email deep links (password reset): exchange the PKCE code for a session,
  // then land on the set-new-password screen.
  useEffect(() => {
    if (!url) return;
    const { path, queryParams } = Linking.parse(url);
    const code = queryParams?.code;
    if (typeof code !== 'string') return;
    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      if (!error && path?.includes('reset-password')) {
        router.replace('/reset-password');
      }
    });
  }, [url, router]);

  // Auth gate. The reset-password screen is exempt — it runs on a recovery session.
  useEffect(() => {
    if (initializing || onResetPassword) return;

    const inAuthGroup = segments[0] === '(auth)';
    if (!session && !inAuthGroup) {
      router.replace('/sign-in');
    } else if (session && inAuthGroup) {
      router.replace('/');
    }
  }, [session, initializing, segments, router, onResetPassword]);

  // Avoid flashing a protected screen before the session resolves.
  if (initializing) return null;

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(log)" options={{ presentation: 'modal', headerShown: false }} />
      <Stack.Screen name="reset-password" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <QueryProvider>
      <AuthProvider>
        <ThemeProvider value={navigationTheme}>
          <RootNavigator />
          <StatusBar style="dark" />
        </ThemeProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
