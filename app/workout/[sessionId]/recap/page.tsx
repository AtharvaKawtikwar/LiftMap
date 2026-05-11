'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Hash, Share2, Sparkles } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { AppCard } from '@/components/liftmap/common/AppCard';
import { EmptyState } from '@/components/liftmap/common/EmptyState';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';
import { MuscleFocusCard } from '@/components/liftmap/recap/MuscleFocusCard';
import { WorkoutStats } from '@/components/liftmap/recap/WorkoutStats';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateMuscleSummary } from '@/lib/liftmap/calculations';
import { muscleLabels, workoutTypeLabels } from '@/lib/liftmap/constants';
import { calculateCurrentStreak } from '@/lib/liftmap/date';

export default function WorkoutRecapPage() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const { loading, isDemoMode, session: authSession, profile } = useAuth();
  const { completedSessions, getSession } = useWorkout();
  const session = getSession(params.sessionId);
  const streak = calculateCurrentStreak(completedSessions);
  const muscleFocus = session
    ? Object.entries(calculateMuscleSummary(session.exercises))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([muscle]) => muscleLabels[muscle as keyof typeof muscleLabels])
        .join(', ') || 'Full Body'
    : 'Full Body';

  useEffect(() => {
    if (!loading && !isDemoMode && !authSession) {
      router.replace('/auth/login');
      return;
    }
    if (!loading && !isDemoMode && !profile) {
      router.replace('/onboarding');
    }
  }, [authSession, isDemoMode, loading, profile, router]);

  if (loading) {
    return <CenteredLoader label="Loading recap" />;
  }

  if (!session) {
    return (
      <PhoneShell>
        <div className="px-6 pt-7">
          <EmptyState
            description="The workout may not be in local state yet. Start and finish a new session to create a recap."
            icon={<Share2 className="text-[#ff6b35]" size={24} />}
            onPress={() => router.replace('/start')}
            title="Recap not found"
            ctaLabel="Start Workout"
          />
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell>
      <ScreenContainer>
        <div className="flex items-center gap-[10px] pt-5 text-center">
          <div className="mb-1.5 flex size-20 items-center justify-center self-center rounded-full bg-[#10b981] shadow-[0_16px_32px_rgba(0,0,0,0.24)]">
            <Sparkles className="text-white" size={38} />
          </div>
          <h1 className="text-[38px] font-bold tracking-[-0.06em] text-white">Workout Complete!</h1>
          <p className="text-[17px] text-[#888888]">Another great {workoutTypeLabels[session.workoutType].toLowerCase()} session.</p>
        </div>

        <div className="space-y-6 rounded-xl border border-[#262626] bg-[linear-gradient(180deg,#141414_0%,#1a1a1a_100%)] p-6">
          <div className="text-center">
            <div className="text-[22px] font-bold text-white">{workoutTypeLabels[session.workoutType]}</div>
            <div className="mt-1 text-[14px] text-[#888888]">{muscleFocus}</div>
          </div>
          <WorkoutStats session={session} streak={streak} />
        </div>

        <AppCard className="space-y-[14px] p-6">
          <div className="text-[18px] font-bold text-white">Top Lift</div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-[15px] text-[#888888]">{session.topLiftExercise ?? 'No lift yet'}</div>
            <div className="flex items-center gap-1.5">
              <Hash className="text-[#ff6b35]" size={18} />
              <div className="text-[26px] font-bold text-[#ff6b35]">{session.topLiftWeight || 0} kg</div>
            </div>
          </div>
        </AppCard>

        <MuscleFocusCard exercises={session.exercises} />

        <AppCard className="border-[rgba(255,107,53,0.2)] bg-[rgba(255,107,53,0.08)]">
          <div className="text-center text-[18px] font-bold leading-[25px] text-white">&quot;{session.aiRecap ?? 'Consistency beats perfection. Another rep toward your best self.'}&quot;</div>
        </AppCard>

        <div className="space-y-[10px]">
          <AppButton icon={<Sparkles className="text-white" size={20} />} onClick={() => router.push(`/workout/${session.id}/share`)} title="Create Share Card" />
          <AppButton onClick={() => router.replace('/dashboard')} title="Back to Home" variant="secondary" />
        </div>
      </ScreenContainer>
    </PhoneShell>
  );
}
