import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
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
  const { completedSessions, loadCompletedSessions } = useWorkout();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [gymName, setGymName] = useState(profile?.gym_name ?? '');
  const [monthlyFee, setMonthlyFee] = useState(profile?.monthly_fee ? String(profile.monthly_fee) : '');
  const [weeklyGoal, setWeeklyGoal] = useState(profile?.weekly_goal ? String(profile.weekly_goal) : '4');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(profile?.fitness_goal ?? 'stay_consistent');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCompletedSessions().catch(() => null);
  }, [loadCompletedSessions]);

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
      setEditing(false);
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

  const displayName = profile?.full_name ?? 'Atharva';
  const displayGym = profile?.gym_name ?? 'No gym set';
  const displayGoal = profile?.fitness_goal ? fitnessGoalLabels[profile.fitness_goal] : 'Stay consistent';
  const displayWeeklyGoal = profile?.weekly_goal ?? 4;

  return (
    <ScreenContainer>
      <Header eyebrow="Profile" title="Your LiftMap" subtitle="Identity, preferences, and the value of showing up." />

      <AppCard style={styles.identity}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{displayName[0]?.toUpperCase() ?? 'A'}</Text>
        </View>
        <View style={styles.identityCopy}>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.handle}>{displayGym}</Text>
          <Text style={styles.profileMeta}>
            {displayWeeklyGoal}x weekly • {displayGoal}
          </Text>
        </View>
      </AppCard>

      <AppCard style={styles.valueCard}>
        <Text style={styles.eyebrow}>Membership Value</Text>
        <Text style={styles.valueTitle}>{costPerWorkout > 0 ? `₹${Math.round(costPerWorkout)}/workout` : 'Value starts after visit one'}</Text>
        <View style={styles.valueGrid}>
          <ProfilePill label="Visits" value={`${visitsThisMonth}`} />
          <ProfilePill label="Monthly Fee" value={profile?.monthly_fee ? `₹${Math.round(profile.monthly_fee)}` : 'Not set'} />
        </View>
        <Text style={styles.valueHint}>
          {visitsThisMonth === 0
            ? 'Log your first monthly visit to calculate gym value.'
            : visitsToTarget > 0
              ? `${visitsToTarget} more visits can bring it below ₹250.`
              : 'Nice. You are already under ₹250 per workout.'}
        </Text>
      </AppCard>

      <AppCard style={styles.preferences}>
        <Text style={styles.cardTitle}>Training Preferences</Text>
        <PreferenceRow label="Weekly Goal" value={`${displayWeeklyGoal}x/week`} />
        <PreferenceRow label="Fitness Goal" value={displayGoal} />
        <PreferenceRow label="Gym" value={displayGym} />
      </AppCard>

      <AppButton title={editing ? 'Cancel Edit' : 'Edit Profile'} variant="secondary" onPress={() => setEditing((value) => !value)} />

      {editing ? (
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
      ) : null}

      <AppButton title="Log Out" variant="secondary" onPress={handleLogout} style={styles.logoutButton} />
    </ScreenContainer>
  );
}

function ProfilePill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillLabel}>{label}</Text>
      <Text style={styles.pillValue}>{value}</Text>
    </View>
  );
}

function PreferenceRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.preferenceRow}>
      <Text style={styles.preferenceLabel}>{label}</Text>
      <Text style={styles.preferenceValue}>{value}</Text>
    </View>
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
    borderRadius: 22,
    height: 68,
    justifyContent: 'center',
    width: 68,
  },
  avatarText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 28,
    fontWeight: '900',
  },
  identityCopy: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '900',
  },
  handle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 4,
  },
  profileMeta: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 6,
  },
  valueCard: {
    gap: spacing.md,
  },
  eyebrow: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  valueTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.9,
  },
  valueGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    padding: spacing.md,
  },
  pillLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  pillValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 4,
  },
  valueHint: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
  },
  preferences: {
    gap: spacing.md,
  },
  cardTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  preferenceRow: {
    alignItems: 'center',
    borderTopColor: palette.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
  },
  preferenceLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '800',
  },
  preferenceValue: {
    color: palette.text,
    flexShrink: 1,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'right',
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
  logoutButton: {
    backgroundColor: '#240c0d',
    borderColor: '#7a2424',
  },
});
