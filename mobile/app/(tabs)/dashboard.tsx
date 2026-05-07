import { router } from 'expo-router';
import { CalendarDays, Dumbbell } from 'lucide-react-native';
import { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '@/components/common/ScreenContainer';
import { StatBlock } from '@/components/common/StatBlock';
import { CostPerWorkoutCard } from '@/components/dashboard/CostPerWorkoutCard';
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
  footerNote: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    textAlign: 'center',
  },
});
