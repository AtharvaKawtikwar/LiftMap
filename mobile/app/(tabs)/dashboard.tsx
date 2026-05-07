import { router } from 'expo-router';
import { CalendarDays, Dumbbell } from 'lucide-react-native';
import { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { SectionHeader } from '@/components/common/SectionHeader';
import { StatBlock } from '@/components/common/StatBlock';
import { CostPerWorkoutCard } from '@/components/dashboard/CostPerWorkoutCard';
import { RecentWorkoutCard } from '@/components/dashboard/RecentWorkoutCard';
import { StreakCard } from '@/components/dashboard/StreakCard';
import { SuggestedWorkoutCard } from '@/components/dashboard/SuggestedWorkoutCard';
import { WeeklyProgressCard } from '@/components/dashboard/WeeklyProgressCard';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import {
  calculateCostPerWorkout,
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
  const costPerWorkout = calculateCostPerWorkout(profile?.monthly_fee, monthlyVisits);
  const streak = calculateCurrentStreak(completedSessions);
  const recent = completedSessions.slice(0, 3);
  const suggestedWorkout = useMemo(() => getSuggestedNextWorkout(completedSessions[0]?.workoutType), [completedSessions]);
  const firstName = profile?.full_name?.split(' ')[0] ?? 'Atharva';

  return (
    <ScreenContainer>
      <Header
        eyebrow={isDemoMode ? 'Demo mode' : 'LiftMap'}
        title={`Hi ${firstName}`}
        subtitle={`${weeklyCompleted} of ${weeklyGoal} workouts completed this week.`}
      />

      <WeeklyProgressCard completed={weeklyCompleted} goal={weeklyGoal} onStart={() => router.push('/(tabs)/start')} />

      <View style={styles.grid}>
        <CostPerWorkoutCard value={costPerWorkout} />
        <StreakCard streak={streak} />
        <StatBlock
          icon={<Dumbbell color={palette.orange} size={16} />}
          label="Month Volume"
          subtext="Total kg moved"
          value={`${Math.round(monthlyVolume).toLocaleString()}`}
        />
        <StatBlock icon={<CalendarDays color={palette.green} size={16} />} label="Visits" subtext="This month" value={`${monthlyVisits}`} />
      </View>

      <SuggestedWorkoutCard workoutType={suggestedWorkout} onPress={() => router.push('/(tabs)/start')} />

      <View style={styles.section}>
        <SectionHeader
          title="Recent Workouts"
          action={<AppButton title="History" variant="ghost" onPress={() => router.push('/(tabs)/history')} />}
        />
        {recent.length > 0 ? (
          recent.map((session) => (
            <RecentWorkoutCard key={session.id} session={session} onPress={() => router.push(`/workout/${session.id}/recap`)} />
          ))
        ) : (
          <EmptyState
            icon={<Dumbbell color={palette.orange} size={24} />}
            title="Your first LiftMap is waiting"
            description="Start a gym session, log a few lifts, and finish with a share-worthy recap card."
            ctaLabel="Start Workout"
            onPress={() => router.push('/(tabs)/start')}
          />
        )}
      </View>

      <Text style={styles.footerNote}>Progress becomes addictive once it becomes visible.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  section: {
    gap: spacing.sm,
  },
  footerNote: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    textAlign: 'center',
  },
});
