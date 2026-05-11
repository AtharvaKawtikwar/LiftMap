'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Dumbbell, Flame, TrendingUp } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { EmptyState } from '@/components/liftmap/common/EmptyState';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { LastWorkoutCard } from '@/components/liftmap/dashboard/LastWorkoutCard';
import { SuggestedWorkoutCard } from '@/components/liftmap/dashboard/SuggestedWorkoutCard';
import { WeeklyProgressCard } from '@/components/liftmap/dashboard/WeeklyProgressCard';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { TabScreen } from '@/components/liftmap/layout/TabScreen';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { countWorkoutsThisMonth, countWorkoutsThisWeek, getSuggestedNextWorkout } from '@/lib/liftmap/calculations';
import { calculateCurrentStreak } from '@/lib/liftmap/date';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const router = useRouter();
  const { profile, isDemoMode, loading, session } = useAuth();
  const { completedSessions, loadCompletedSessions } = useWorkout();

  useEffect(() => {
    if (!loading && !isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }
    if (!loading && !isDemoMode && !profile) {
      router.replace('/onboarding');
      return;
    }
  }, [isDemoMode, loading, profile, router, session]);

  useEffect(() => {
    loadCompletedSessions().catch((error) => window.alert(`Could not load workouts: ${error.message}`));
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

  if (loading) {
    return <CenteredLoader label="Loading dashboard" />;
  }

  return (
    <TabScreen>
      <ScreenContainer>
        <div>
          <h1 className="text-[30px] font-bold tracking-[-0.04em] text-white">
            {getGreeting()}, {firstName}
          </h1>
          <p className="mt-1 text-[16px] text-[#888888]">{isDemoMode ? 'Demo mode is on.' : 'Ready to train?'}</p>
        </div>

        <div className="rounded-xl bg-[linear-gradient(135deg,#ff6b35_0%,#ff8c61_100%)] p-6">
          <div className="mb-[14px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Flame className="text-white" size={24} />
              <span className="text-[18px] font-bold text-white">Current Streak</span>
            </div>
            <span className="text-[38px] font-bold text-white">{streak}</span>
          </div>
          <p className="text-[15px] text-white/90">{streak > 0 ? "Keep it going. You're on fire." : 'Finish today to start the streak.'}</p>
        </div>

        <WeeklyProgressCard completed={weeklyCompleted} goal={weeklyGoal} />

        <AppButton
          className="min-h-16"
          icon={<Dumbbell className="text-white" size={24} strokeWidth={2.4} />}
          onClick={() => router.push('/start')}
          title="Start Today's Workout"
        />

        <div className="grid grid-cols-2 gap-[14px]">
          <div className="rounded-xl border border-[#262626] bg-[#141414] p-5">
            <TrendingUp className="text-[#ff6b35]" size={24} />
            <div className="mt-2 text-[30px] font-bold tracking-[-0.04em] text-white">₹{costPerWorkout > 0 ? costPerWorkout : 0}</div>
            <div className="mt-1 text-[14px] text-[#888888]">Per workout</div>
          </div>
          <div className="rounded-xl border border-[#262626] bg-[#141414] p-5">
            <Calendar className="text-[#10b981]" size={24} />
            <div className="mt-2 text-[30px] font-bold tracking-[-0.04em] text-white">{monthlyVisits}</div>
            <div className="mt-1 text-[14px] text-[#888888]">This month</div>
          </div>
        </div>

        <div className="space-y-[10px]">
          <h2 className="text-[18px] font-bold text-white">Suggested Next Workout</h2>
          <SuggestedWorkoutCard onPress={() => router.push('/start')} workoutType={suggestedWorkout} />
        </div>

        <div className="space-y-[10px]">
          <h2 className="text-[18px] font-bold text-white">Last Workout</h2>
          {lastWorkout ? (
            <LastWorkoutCard session={lastWorkout} />
          ) : (
            <EmptyState
              description="Finish a workout and we'll turn it into a shareable proof card."
              icon={<Dumbbell className="text-[#ff6b35]" size={24} />}
              onPress={() => router.push('/start')}
              title="Your first LiftMap is waiting"
              ctaLabel="Start Workout"
            />
          )}
        </div>
      </ScreenContainer>
    </TabScreen>
  );
}
