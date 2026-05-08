import { router } from 'expo-router';
import { Calendar, Dumbbell, Flame, TrendingUp } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { LastWorkoutCard } from '@/components/dashboard/LastWorkoutCard';
import { SubscriptionValueCard } from '@/components/dashboard/SubscriptionValueCard';
import { SuggestedWorkoutCard } from '@/components/dashboard/SuggestedWorkoutCard';
import { WeeklyProgressCard } from '@/components/dashboard/WeeklyProgressCard';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { countWorkoutsThisMonth, countWorkoutsThisWeek, getSuggestedNextWorkout } from '@/lib/calculations';
import { calculateCurrentStreak } from '@/lib/date';
import { palette, radius, spacing, typefaces } from '@/src/theme';

export default function DashboardScreen() {
  const { profile, isDemoMode } = useAuth();
  const { completedSessions, loadCompletedSessions } = useWorkout();

  useEffect(() => {
    loadCompletedSessions().catch((error) => Alert.alert('Could not load workouts', error.message));
  }, [loadCompletedSessions]);

  const weeklyGoal = profile?.weekly_goal ?? 4;
  const weeklyCompleted = countWorkoutsThisWeek(completedSessions);
  const monthlyVisits = countWorkoutsThisMonth(completedSessions);
  const streak = calculateCurrentStreak(completedSessions);
  const suggestedWorkout = useMemo(() => getSuggestedNextWorkout(completedSessions[0]?.workoutType), [completedSessions]);
  const lastWorkout = completedSessions[0];
  const firstName = profile?.full_name?.split(' ')[0] ?? 'Atharva';
  const monthlyFee = profile?.monthly_fee ?? 0;
  const costPerWorkout = monthlyFee && monthlyVisits > 0 ? Math.round(monthlyFee / monthlyVisits) : 0;

  return (
    <ScreenContainer>
      <View>
        <Text style={styles.title}>{getGreeting()}, {firstName}</Text>
        <Text style={styles.subtitle}>{isDemoMode ? 'Demo mode is on.' : 'Ready to train?'}</Text>
      </View>

      <LinearGradient colors={[palette.orange, palette.orangeSoft]} style={styles.streakCard}>
        <View style={styles.streakHeader}>
          <View style={styles.streakLabelRow}>
            <Flame color={palette.text} size={24} />
            <Text style={styles.streakLabel}>Current Streak</Text>
          </View>
          <Text style={styles.streakNumber}>{streak}</Text>
        </View>
        <Text style={styles.streakCopy}>{streak > 0 ? "Keep it going. You're on fire." : 'Finish today to start the streak.'}</Text>
      </LinearGradient>

      <WeeklyProgressCard completed={weeklyCompleted} goal={weeklyGoal} ctaLabel="Start Today's Workout" onStart={() => router.push('/(tabs)/start')} />

      <View style={styles.statGrid}>
        <DashboardMetric
          icon={<TrendingUp color={palette.orange} size={24} />}
          value={costPerWorkout > 0 ? `₹${costPerWorkout}` : '₹0'}
          label="Per workout"
        />
        <DashboardMetric icon={<Calendar color={palette.green} size={24} />} value={`${monthlyVisits}`} label="This month" />
      </View>

      <SubscriptionValueCard monthlyFee={profile?.monthly_fee} visitsThisMonth={monthlyVisits} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suggested Next Workout</Text>
        <SuggestedWorkoutCard workoutType={suggestedWorkout} onPress={() => router.push('/(tabs)/start')} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Last Workout</Text>
        {lastWorkout ? (
          <LastWorkoutCard session={lastWorkout} />
        ) : (
          <EmptyState
            icon={<Dumbbell color={palette.orange} size={24} />}
            title="Your first LiftMap is waiting"
            description="Finish a workout and we'll turn it into a shareable proof card."
            ctaLabel="Start Workout"
            onPress={() => router.push('/(tabs)/start')}
          />
        )}
      </View>

      <Text style={styles.footerNote}>Progress becomes addictive once it becomes visible.</Text>
    </ScreenContainer>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function DashboardMetric({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <AppCard style={styles.metric}>
      {icon}
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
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
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 16,
    marginTop: 4,
  },
  streakCard: {
    borderRadius: radius.xl,
    padding: 24,
  },
  streakHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  streakLabelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  streakLabel: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 18,
    fontWeight: '700',
  },
  streakNumber: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 42,
    fontWeight: '700',
  },
  streakCopy: {
    color: 'rgba(255,255,255,0.9)',
    fontFamily: typefaces.body,
    fontSize: 15,
  },
  statGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metric: {
    flex: 1,
    gap: 8,
    padding: 20,
  },
  metricValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 30,
    fontWeight: '700',
  },
  metricLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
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
  footerNote: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    textAlign: 'center',
  },
});
