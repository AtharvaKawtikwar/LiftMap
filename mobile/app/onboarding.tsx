import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { useAuth } from '@/contexts/AuthContext';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { FitnessGoal } from '@/types/workout';

const totalSteps = 4;
const goals: { id: FitnessGoal; label: string; emoji: string }[] = [
  { id: 'improve_strength', label: 'Build Strength', emoji: '💪' },
  { id: 'build_muscle', label: 'Gain Muscle', emoji: '🔥' },
  { id: 'lose_fat', label: 'Lose Weight', emoji: '⚡' },
  { id: 'stay_consistent', label: 'Stay Active', emoji: '✨' },
];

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

  function handleNext() {
    if (step < totalSteps) {
      setStep((value) => value + 1);
      return;
    }

    handleSubmit();
  }

  return (
    <ScreenContainer>
      <View style={styles.top}>
        {step > 1 ? (
          <Pressable onPress={() => setStep((value) => Math.max(1, value - 1))} style={styles.backButton}>
            <ChevronLeft color={palette.textSecondary} size={24} />
          </Pressable>
        ) : (
          <View style={styles.backSpacer} />
        )}
        <View style={styles.progressTrack}>
          <View style={[styles.progress, { width: `${(step / totalSteps) * 100}%` }]} />
        </View>
        <Text style={styles.stepText}>
          Step {step} of {totalSteps}
        </Text>
      </View>

      {step === 1 ? (
        <View style={styles.block}>
          <ScreenCopy title="Where do you train?" subtitle="We'll help you track your gym membership value." />
          <Field label="Gym Name" value={gymName} onChangeText={setGymName} placeholder="e.g., Cult Fit, Gold's Gym" />
        </View>
      ) : null}

      {step === 2 ? (
        <View style={styles.block}>
          <ScreenCopy title="How much do you pay?" subtitle="We'll calculate cost per workout." />
          <Field label="Monthly Membership Fee" value={monthlyFee} onChangeText={setMonthlyFee} placeholder="2000" keyboardType="numeric" />
        </View>
      ) : null}

      {step === 3 ? (
        <View style={styles.block}>
          <ScreenCopy title="Weekly workout goal" subtitle="How many times per week do you want to train?" />
          <View style={styles.goalGrid}>
            {[2, 3, 4, 5].map((num) => (
              <Pressable key={num} onPress={() => setWeeklyGoal(num)} style={[styles.goalSquare, weeklyGoal === num && styles.activeSquare]}>
                <Text style={styles.goalNumber}>{num}x</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {step === 4 ? (
        <View style={styles.block}>
          <ScreenCopy title="What's your goal?" subtitle="This helps us personalize your experience." />
          <View style={styles.goalList}>
            {goals.map((goal) => (
              <Pressable key={goal.id} onPress={() => setFitnessGoal(goal.id)} style={[styles.goalCard, fitnessGoal === goal.id && styles.activeCard]}>
                <Text style={styles.goalEmoji}>{goal.emoji}</Text>
                <Text style={[styles.goalText, fitnessGoal === goal.id && styles.activeText]}>{goal.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      <AppButton title={step === totalSteps ? 'Get Started' : 'Continue'} loading={loading} onPress={handleNext} />
    </ScreenContainer>
  );
}

function ScreenCopy({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'numeric';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.dim}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    gap: spacing.sm,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  backSpacer: {
    height: 32,
  },
  progressTrack: {
    backgroundColor: palette.border,
    borderRadius: radius.pill,
    height: 8,
    overflow: 'hidden',
  },
  progress: {
    backgroundColor: palette.orange,
    borderRadius: radius.pill,
    height: '100%',
  },
  stepText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  block: {
    gap: spacing.xl,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 7,
  },
  field: {
    gap: 8,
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
    minHeight: 54,
    paddingHorizontal: 14,
  },
  goalGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  goalSquare: {
    alignItems: 'center',
    aspectRatio: 1,
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
  },
  activeSquare: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
  },
  goalNumber: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 28,
    fontWeight: '700',
  },
  goalList: {
    gap: spacing.sm,
  },
  goalCard: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
  },
  activeCard: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
  },
  goalEmoji: {
    fontSize: 28,
    lineHeight: 34,
  },
  goalText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  activeText: {
    color: palette.orange,
  },
});
