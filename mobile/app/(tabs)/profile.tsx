import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { StatBlock } from '@/components/common/StatBlock';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateCostPerWorkout, countWorkoutsThisMonth } from '@/lib/calculations';
import { fitnessGoalLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { FitnessGoal } from '@/types/workout';

const goals = Object.keys(fitnessGoalLabels) as FitnessGoal[];

export default function ProfileScreen() {
  const { profile, signOut, upsertProfile } = useAuth();
  const { completedSessions } = useWorkout();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [gymName, setGymName] = useState(profile?.gym_name ?? '');
  const [monthlyFee, setMonthlyFee] = useState(profile?.monthly_fee ? String(profile.monthly_fee) : '');
  const [weeklyGoal, setWeeklyGoal] = useState(profile?.weekly_goal ? String(profile.weekly_goal) : '4');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(profile?.fitness_goal ?? 'stay_consistent');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFullName(profile?.full_name ?? '');
    setGymName(profile?.gym_name ?? '');
    setMonthlyFee(profile?.monthly_fee ? String(profile.monthly_fee) : '');
    setWeeklyGoal(profile?.weekly_goal ? String(profile.weekly_goal) : '4');
    setFitnessGoal(profile?.fitness_goal ?? 'stay_consistent');
  }, [profile]);

  const visitsThisMonth = countWorkoutsThisMonth(completedSessions);
  const costPerWorkout = calculateCostPerWorkout(profile?.monthly_fee, visitsThisMonth);
  const nextTarget = profile?.monthly_fee && visitsThisMonth > 0 ? Math.ceil(profile.monthly_fee / 250) : 0;
  const visitsToTarget = Math.max(0, nextTarget - visitsThisMonth);

  async function handleSave() {
    setSaving(true);
    try {
      await upsertProfile({
        full_name: fullName.trim() || null,
        gym_name: gymName.trim() || null,
        monthly_fee: monthlyFee ? Number(monthlyFee) : null,
        weekly_goal: weeklyGoal ? Number(weeklyGoal) : 4,
        fitness_goal: fitnessGoal,
      });
      Alert.alert('Profile saved', 'Your LiftMap setup is updated.');
    } catch (error) {
      Alert.alert('Could not save profile', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut();
      router.replace('/auth/login');
    } catch (error) {
      Alert.alert('Could not log out', error instanceof Error ? error.message : 'Try again in a moment.');
    }
  }

  return (
    <ScreenContainer>
      <Header eyebrow="Profile" title={profile?.full_name ?? 'Your LiftMap'} subtitle={profile?.gym_name ?? 'Set your gym details below.'} />

      <AppCard style={styles.identity}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{(profile?.full_name ?? 'A')[0]?.toUpperCase()}</Text>
        </View>
        <View style={styles.identityCopy}>
          <Text style={styles.name}>{profile?.full_name ?? 'Atharva'}</Text>
          <Text style={styles.handle}>{profile?.gym_name ?? 'No gym set'} • {profile?.weekly_goal ?? 4}x weekly</Text>
        </View>
      </AppCard>

      <AppCard>
        <Text style={styles.cardTitle}>Subscription Value</Text>
        <Text style={styles.valueCopy}>
          {costPerWorkout > 0
            ? `Your gym currently costs ₹${Math.round(costPerWorkout)}/workout.`
            : 'Log your first monthly visit to calculate gym value.'}
        </Text>
        <Text style={styles.valueHint}>
          {visitsToTarget > 0 ? `${visitsToTarget} more visits can bring it below ₹250.` : 'Nice. You are already getting strong value from this month.'}
        </Text>
      </AppCard>

      <View style={styles.grid}>
        <StatBlock label="Visits" value={`${visitsThisMonth}`} subtext="This month" />
        <StatBlock label="Goal" value={`${profile?.weekly_goal ?? 4}x`} subtext="Per week" />
      </View>

      <AppCard style={styles.form}>
        <Text style={styles.cardTitle}>Edit Profile</Text>
        <TextInput placeholder="Full name" placeholderTextColor={palette.dim} style={styles.input} value={fullName} onChangeText={setFullName} />
        <TextInput placeholder="Gym name" placeholderTextColor={palette.dim} style={styles.input} value={gymName} onChangeText={setGymName} />
        <View style={styles.inputRow}>
          <TextInput
            keyboardType="numeric"
            placeholder="Monthly fee"
            placeholderTextColor={palette.dim}
            style={[styles.input, styles.flexInput]}
            value={monthlyFee}
            onChangeText={setMonthlyFee}
          />
          <TextInput
            keyboardType="numeric"
            placeholder="Weekly goal"
            placeholderTextColor={palette.dim}
            style={[styles.input, styles.flexInput]}
            value={weeklyGoal}
            onChangeText={setWeeklyGoal}
          />
        </View>
        <View style={styles.goalChips}>
          {goals.map((goal) => (
            <Pressable key={goal} onPress={() => setFitnessGoal(goal)} style={[styles.chip, fitnessGoal === goal && styles.chipActive]}>
              <Text style={[styles.chipText, fitnessGoal === goal && styles.chipTextActive]}>{fitnessGoalLabels[goal]}</Text>
            </Pressable>
          ))}
        </View>
        <AppButton title="Save Profile" loading={saving} onPress={handleSave} />
      </AppCard>

      <AppButton title="Log Out" variant="secondary" onPress={handleLogout} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  identity: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: 20,
    height: 62,
    justifyContent: 'center',
    width: 62,
  },
  avatarText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 26,
    fontWeight: '900',
  },
  identityCopy: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '900',
  },
  handle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  cardTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  valueCopy: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
    lineHeight: 22,
    marginTop: 10,
  },
  valueHint: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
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
    fontSize: 15,
    minHeight: 54,
    paddingHorizontal: 14,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flexInput: {
    flex: 1,
  },
  goalChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: palette.orange,
    borderColor: palette.orange,
  },
  chipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
  chipTextActive: {
    color: palette.text,
  },
});
