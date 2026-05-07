import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { fitnessGoalLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { FitnessGoal } from '@/types/workout';

const goals = Object.keys(fitnessGoalLabels) as FitnessGoal[];

export default function OnboardingScreen() {
  const { profile, upsertProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [gymName, setGymName] = useState(profile?.gym_name ?? '');
  const [monthlyFee, setMonthlyFee] = useState(profile?.monthly_fee ? String(profile.monthly_fee) : '');
  const [weeklyGoal, setWeeklyGoal] = useState(profile?.weekly_goal ?? 4);
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(profile?.fitness_goal ?? 'stay_consistent');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    try {
      await upsertProfile({
        gym_name: gymName.trim() || null,
        monthly_fee: monthlyFee ? Number(monthlyFee) : null,
        weekly_goal: weeklyGoal,
        fitness_goal: fitnessGoal,
      });
      router.replace('/(tabs)/dashboard');
    } catch (error) {
      Alert.alert('Could not save onboarding', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer>
      <View style={styles.progressRow}>
        {[1, 2, 3].map((item) => (
          <View key={item} style={[styles.progressDot, item <= step && styles.progressDotActive]} />
        ))}
      </View>

      {step === 1 ? (
        <>
          <Header eyebrow="Step 1 of 3" title="Your gym home" subtitle="Membership value works best when LiftMap knows where you train." />
          <AppCard style={styles.form}>
            <TextInput
              onChangeText={setGymName}
              placeholder="Gym name"
              placeholderTextColor={palette.dim}
              style={styles.input}
              value={gymName}
            />
            <TextInput
              keyboardType="numeric"
              onChangeText={setMonthlyFee}
              placeholder="Monthly fee, e.g. 2000"
              placeholderTextColor={palette.dim}
              style={styles.input}
              value={monthlyFee}
            />
          </AppCard>
          <AppButton title="Continue" onPress={() => setStep(2)} />
        </>
      ) : null}

      {step === 2 ? (
        <>
          <Header eyebrow="Step 2 of 3" title="Weekly target" subtitle="Pick a number that feels boringly repeatable. That is where streaks are born." />
          <AppCard style={styles.goalCard}>
            <Text style={styles.bigNumber}>{weeklyGoal}</Text>
            <Text style={styles.goalLabel}>workouts per week</Text>
          </AppCard>
          <View style={styles.dayGrid}>
            {[1, 2, 3, 4, 5, 6, 7].map((value) => (
              <Pressable key={value} onPress={() => setWeeklyGoal(value)} style={[styles.dayButton, weeklyGoal === value && styles.dayActive]}>
                <Text style={[styles.dayText, weeklyGoal === value && styles.dayTextActive]}>{value}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.buttonRow}>
            <AppButton title="Back" variant="secondary" onPress={() => setStep(1)} style={styles.flexButton} />
            <AppButton title="Continue" onPress={() => setStep(3)} style={styles.flexButton} />
          </View>
        </>
      ) : null}

      {step === 3 ? (
        <>
          <Header eyebrow="Step 3 of 3" title="Primary goal" subtitle="This helps LiftMap tune copy and suggested workouts." />
          <View style={styles.options}>
            {goals.map((goal) => (
              <Pressable key={goal} onPress={() => setFitnessGoal(goal)} style={[styles.option, fitnessGoal === goal && styles.optionActive]}>
                <Text style={[styles.optionText, fitnessGoal === goal && styles.optionTextActive]}>{fitnessGoalLabels[goal]}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.buttonRow}>
            <AppButton title="Back" variant="secondary" onPress={() => setStep(2)} style={styles.flexButton} />
            <AppButton title="Create My LiftMap" loading={loading} onPress={handleSubmit} style={styles.flexButton} />
          </View>
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progressRow: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    backgroundColor: palette.surfaceRaised,
    borderRadius: 999,
    flex: 1,
    height: 5,
  },
  progressDotActive: {
    backgroundColor: palette.orange,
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
  goalCard: {
    alignItems: 'center',
  },
  bigNumber: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 64,
    fontWeight: '900',
  },
  goalLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '800',
  },
  dayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dayButton: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    width: '22%',
  },
  dayActive: {
    backgroundColor: palette.orange,
    borderColor: palette.orange,
  },
  dayText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '900',
  },
  dayTextActive: {
    color: palette.text,
  },
  options: {
    gap: spacing.sm,
  },
  option: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  optionActive: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
  },
  optionText: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '900',
  },
  optionTextActive: {
    color: palette.orange,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flexButton: {
    flex: 1,
  },
});
