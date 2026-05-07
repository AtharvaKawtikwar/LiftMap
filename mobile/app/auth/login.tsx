import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { supabaseEnvError } from '@/lib/supabase';
import { palette, radius, spacing, typefaces } from '@/src/theme';

export default function LoginScreen() {
  const { signIn, isDemoMode } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleLogin() {
    setBusy(true);
    setErrorMessage(null);

    try {
      const profile = await signIn(email.trim(), password);
      router.replace(profile || isDemoMode ? '/(tabs)/dashboard' : '/onboarding');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Please check your email and password.';
      setErrorMessage(message);
      Alert.alert('Sign in failed', message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header eyebrow="Welcome back" title="Sign in" subtitle="Continue your streak and turn today into another visible win." />

      <AppCard style={styles.form}>
        {isDemoMode ? <Text style={styles.demo}>{supabaseEnvError} Demo mode still lets you explore the full flow.</Text> : null}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor={palette.dim}
          style={styles.input}
          value={email}
        />
        <TextInput
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor={palette.dim}
          secureTextEntry
          style={styles.input}
          value={password}
        />
        <AppButton title={isDemoMode ? 'Continue in Demo Mode' : 'Sign In'} loading={busy} onPress={handleLogin} />
      </AppCard>

      <View style={styles.linkRow}>
        <Text style={styles.muted}>New here? </Text>
        <Link href="/auth/signup">
          <Text style={styles.link}>Create account</Text>
        </Link>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'center',
  },
  form: {
    gap: spacing.md,
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  demo: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    lineHeight: 18,
  },
  error: {
    color: palette.red,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '800',
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  muted: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  link: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
  },
});
