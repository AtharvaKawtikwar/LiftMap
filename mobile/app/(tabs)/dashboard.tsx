import { router } from 'expo-router';
import { CalendarDays, Dumbbell, Flame } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AppCard } from '@/components/common/AppCard';
import { LastWorkoutCard } from '@/components/dashboard/LastWorkoutCard';
import { SubscriptionValueCard } from '@/components/dashboard/SubscriptionValueCard';
import { SuggestedWorkoutCard } from '@/components/dashboard/SuggestedWorkoutCard';
import { WeeklyProgressCard } from '@/components/dashboard/WeeklyProgressCard';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import {
  countWorkoutsThisMonth,
  countWorkoutsThisWeek,
  getSuggestedNextWorkout,
} from '@/lib/calculations';
import { calculateCurrentStreak } from '@/lib/date';
import { palette, spacing, typefaces } from '@/src/theme';

export default function DashboardScreen() {
  const { profile, isDemoMode } = useAuth();
  const { completedSessions, loadCompletedSessions } = useWorkout();

  useEffect(() => {
    loadCompletedSessions().catch((error) => Alert.alert('Could not load workouts', error.message));
  }, [loadCompletedSessions]);

  const weeklyGoal = profile?.weekly_goal ?? 4;
  const weeklyCompleted = countWorkoutsThisWeek(completedSessions);
  const monthlyVisits = countWorkoutsThisMonth(completedSessions);
  const monthlyVolume = completedSessions.reduce((total, session) => total + session.totalVolume, 0);
  const streak = calculateCurrentStreak(completedSessions);
  const suggestedWorkout = useMemo(() => getSuggestedNextWorkout(completedSessions[0]?.workoutType), [completedSessions]);
  const lastWorkout = completedSessions[0];
  const firstName = profile?.full_name?.split(' ')[0] ?? 'Atharva';

  return (
    <ScreenContainer>
      <Header
        eyebrow={isDemoMode ? 'Demo mode' : 'LiftMap'}
        title={`Hi ${firstName}`}
        subtitle={`${weeklyCompleted} of ${weeklyGoal} workouts completed this week.`}
      />

      <WeeklyProgressCard completed={weeklyCompleted} goal={weeklyGoal} ctaLabel="Start Today's Workout" onStart={() => router.push('/(tabs)/start')} />

      <SubscriptionValueCard monthlyFee={profile?.monthly_fee} visitsThisMonth={monthlyVisits} />

      <SuggestedWorkoutCard workoutType={suggestedWorkout} onPress={() => router.push('/(tabs)/start')} />

      <View style={styles.compactStats}>
        <DashboardMiniStat icon={<Flame color={palette.green} size={16} />} label="Streak" value={`${streak}d`} />
        <DashboardMiniStat icon={<Dumbbell color={palette.orange} size={16} />} label="Volume" value={`${Math.round(monthlyVolume).toLocaleString()}`} />
        <DashboardMiniStat icon={<CalendarDays color={palette.green} size={16} />} label="Visits" value={`${monthlyVisits}`} />
      </View>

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

      <Text style={styles.footerNote}>Progress becomes addictive once it becomes visible.</Text>
    </ScreenContainer>
  );
}

function DashboardMiniStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <AppCard style={styles.miniStat}>
      <View style={styles.miniTop}>
        <Text style={styles.miniLabel}>{label}</Text>
        {icon}
      </View>
      <Text style={styles.miniValue}>{value}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  compactStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  miniStat: {
    flex: 1,
    minWidth: '29%',
    padding: spacing.md,
  },
  miniTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  miniLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  miniValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 8,
  },
  footerNote: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    textAlign: 'center',
  },
});
