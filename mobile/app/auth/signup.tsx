import { Link, router } from 'expo-router';
import { Dumbbell } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { useAuth } from '@/contexts/AuthContext';
import { palette, radius, shadows, spacing, typefaces } from '@/src/theme';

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
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Dumbbell color={palette.text} size={40} strokeWidth={2.6} />
        </View>
        <Text style={styles.appName}>LiftMap</Text>
        <Text style={styles.tagline}>Create your account and make consistency visible.</Text>
      </View>

      <View style={styles.form}>
        {isDemoMode ? <Text style={styles.demo}>Demo mode is active until Supabase env vars are added.</Text> : null}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <FieldLabel label="Name" />
        <TextInput onChangeText={setFullName} placeholder="Your name" placeholderTextColor={palette.dim} returnKeyType="next" style={styles.input} value={fullName} />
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
        <AppButton title="Create Account" loading={busy} onPress={handleSignup} />
        <View style={styles.linkRow}>
          <Text style={styles.muted}>Already have an account? </Text>
          <Link href="/auth/login">
            <Text style={styles.link}>Sign in</Text>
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
