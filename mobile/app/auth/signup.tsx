import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { palette, radius, spacing, typefaces } from '@/src/theme';

export default function SignupScreen() {
  const { signUp, isDemoMode } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSignup() {
    if (!fullName.trim()) {
      Alert.alert('Add your name', 'LiftMap uses this on your share cards.');
      return;
    }

    if (!isDemoMode && (!email.trim() || password.length < 6)) {
      Alert.alert('Check your details', 'Use a valid email and a password with at least 6 characters.');
      return;
    }

    setBusy(true);
    setErrorMessage(null);

    try {
      await signUp({ fullName: fullName.trim(), email: email.trim(), password });
      router.replace('/onboarding');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not create your account.';
      setErrorMessage(message);
      Alert.alert('Signup failed', message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScreenContainer contentStyle={styles.screen}>
      <Header eyebrow="Create LiftMap" title="Start showing up" subtitle="A quick setup now, a better recap after every workout." />

      <AppCard style={styles.form}>
        {isDemoMode ? <Text style={styles.demo}>Demo mode is active until Supabase env vars are added.</Text> : null}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <TextInput
          onChangeText={setFullName}
          placeholder="Full name"
          placeholderTextColor={palette.dim}
          style={styles.input}
          value={fullName}
        />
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
        <AppButton title="Continue" loading={busy} onPress={handleSignup} />
      </AppCard>

      <View style={styles.linkRow}>
        <Text style={styles.muted}>Have an account? </Text>
        <Link href="/auth/login">
          <Text style={styles.link}>Sign in</Text>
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
