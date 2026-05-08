import { Link, router } from 'expo-router';
import { Dumbbell } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { useAuth } from '@/contexts/AuthContext';
import { supabaseEnvError } from '@/lib/supabase';
import { palette, radius, shadows, spacing, typefaces } from '@/src/theme';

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
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Dumbbell color={palette.text} size={40} strokeWidth={2.6} />
        </View>
        <Text style={styles.appName}>LiftMap</Text>
        <Text style={styles.tagline}>Track workouts. Build streaks. Share proof.</Text>
      </View>

      <View style={styles.form}>
        {isDemoMode ? <Text style={styles.demo}>{supabaseEnvError} Demo mode still lets you explore the full flow.</Text> : null}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <FieldLabel label="Email" />
        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor={palette.dim}
          returnKeyType="next"
          style={styles.input}
          value={email}
        />
        <FieldLabel label="Password" />
        <TextInput
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor={palette.dim}
          returnKeyType="done"
          secureTextEntry
          style={styles.input}
          value={password}
        />
      </View>

      <View style={styles.actions}>
        <AppButton title={isDemoMode ? 'Continue in Demo Mode' : 'Sign In'} loading={busy} onPress={handleLogin} />
        <View style={styles.linkRow}>
          <Text style={styles.muted}>New here? </Text>
          <Link href="/auth/signup">
            <Text style={styles.link}>Create account</Text>
          </Link>
        </View>
      </View>
    </ScreenContainer>
  );
}

function FieldLabel({ label }: { label: string }) {
  return <Text style={styles.fieldLabel}>{label}</Text>;
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'center',
  },
  brand: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: 28,
    height: 80,
    justifyContent: 'center',
    marginBottom: spacing.md,
    width: 80,
    ...shadows.orange,
  },
  appName: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 42,
    fontWeight: '700',
    letterSpacing: -1.2,
  },
  tagline: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 15,
    textAlign: 'center',
  },
  form: {
    gap: 9,
    marginTop: spacing.lg,
  },
  fieldLabel: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
    paddingHorizontal: 4,
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 14,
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
    fontWeight: '700',
  },
  actions: {
    gap: spacing.sm,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  muted: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  link: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
});
