import { router } from 'expo-router';
import { ChevronRight, IndianRupee, MapPin, Target, User } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateCostPerWorkout, countWorkoutsThisMonth } from '@/lib/calculations';
import { fitnessGoalLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { FitnessGoal } from '@/types/workout';

const goals = Object.keys(fitnessGoalLabels) as FitnessGoal[];

export default function ProfileScreen() {
  const { profile, signOut, upsertProfile, user } = useAuth();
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
  const displayEmail = user?.email ?? 'atharva@liftmap.app';
  const displayGym = profile?.gym_name ?? 'No gym set';
  const displayGoal = profile?.fitness_goal ? fitnessGoalLabels[profile.fitness_goal] : 'Stay consistent';
  const displayWeeklyGoal = profile?.weekly_goal ?? 4;

  return (
    <ScreenContainer>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.identity}>
        <LinearGradient colors={[palette.orange, palette.orangeSoft]} style={styles.avatar}>
          <User color={palette.text} size={34} />
        </LinearGradient>
        <View style={styles.identityCopy}>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.handle}>{displayEmail}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gym Details</Text>
        <InfoRow icon={<MapPin color={palette.textSecondary} size={20} />} label="Gym" value={displayGym} />
        <InfoRow icon={<IndianRupee color={palette.green} size={20} />} label="Monthly Fee" value={profile?.monthly_fee ? `₹${Math.round(profile.monthly_fee)}/month` : 'Not set'} />
        <InfoRow icon={<Target color={palette.orange} size={20} />} label="Weekly Goal" value={`${displayWeeklyGoal}x per week`} />
        <InfoRow icon={<User color={palette.textSecondary} size={20} />} label="Fitness Goal" value={displayGoal} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>This Month</Text>
        <View style={styles.monthGrid}>
          <AppCard style={styles.monthCard}>
            <Text style={styles.monthValue}>{visitsThisMonth}</Text>
            <Text style={styles.monthLabel}>Workouts</Text>
          </AppCard>
          <AppCard style={styles.monthCard}>
            <Text style={[styles.monthValue, styles.greenText]}>{costPerWorkout > 0 ? `₹${Math.round(costPerWorkout)}` : '₹0'}</Text>
            <Text style={styles.monthLabel}>Per Workout</Text>
          </AppCard>
        </View>
        <AppCard style={styles.valueCallout}>
          <Text style={styles.valueCopy}>
            {visitsThisMonth > 0 ? "You've made your membership worth it." : 'Log your first monthly visit to calculate gym value.'}
          </Text>
          <Text style={styles.valueHint}>
            {visitsThisMonth > 0 && visitsToTarget > 0
              ? `${visitsToTarget} more visits can bring it below ₹250.`
              : visitsThisMonth > 0
                ? 'You are already under ₹250 per workout.'
                : `${displayGoal} starts with one workout.`}
          </Text>
        </AppCard>
      </View>

      <AppButton title={editing ? 'Cancel Edit' : 'Edit Profile'} variant="secondary" onPress={() => setEditing((value) => !value)} />

      {editing ? (
        <AppCard style={styles.form}>
          <Text style={styles.sectionTitle}>Edit Profile</Text>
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

      <AppButton title="Sign Out" variant="secondary" onPress={handleLogout} style={styles.logoutButton} />
    </ScreenContainer>
  );
}

function InfoRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <AppCard style={styles.infoRow}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoCopy}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
      <ChevronRight color={palette.textSecondary} size={20} />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  identity: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: 2,
  },
  avatar: {
    alignItems: 'center',
    borderRadius: 22,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  identityCopy: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 25,
    fontWeight: '700',
  },
  handle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 4,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  infoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    padding: 18,
  },
  infoIcon: {
    alignItems: 'center',
    backgroundColor: palette.border,
    borderRadius: radius.md,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  infoCopy: {
    flex: 1,
  },
  infoLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  infoValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 3,
  },
  monthGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  monthCard: {
    alignItems: 'center',
    flex: 1,
  },
  monthValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 31,
    fontWeight: '700',
  },
  greenText: {
    color: palette.green,
  },
  monthLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  valueCallout: {
    backgroundColor: palette.greenSoft,
    borderColor: 'rgba(16,185,129,0.24)',
  },
  valueCopy: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
  },
  valueHint: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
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
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: palette.orange,
  },
  chipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  chipTextActive: {
    color: palette.text,
  },
  logoutButton: {
    borderColor: '#5c1f1f',
  },
});
