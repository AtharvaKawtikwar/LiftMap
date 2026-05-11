'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Hash, Image as ImageIcon, Timer, TrendingUp } from 'lucide-react';

import { EmptyState } from '@/components/liftmap/common/EmptyState';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { TabScreen } from '@/components/liftmap/layout/TabScreen';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getSuggestedNextWorkout } from '@/lib/liftmap/calculations';
import { workoutTypeLabels } from '@/lib/liftmap/constants';
import { formatShortDate } from '@/lib/liftmap/date';
import type { WorkoutSessionWithExercises, WorkoutType } from '@/lib/liftmap/types';

type Filter = 'all' | WorkoutType;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'push', label: 'Push' },
  { id: 'pull', label: 'Pull' },
  { id: 'legs', label: 'Legs' },
];

export default function HistoryPage() {
  const router = useRouter();
  const { loading, isDemoMode, session, profile } = useAuth();
  const { completedSessions, loadCompletedSessions } = useWorkout();
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    if (!loading && !isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }
    if (!loading && !isDemoMode && !profile) {
      router.replace('/onboarding');
    }
  }, [isDemoMode, loading, profile, router, session]);

  useEffect(() => {
    loadCompletedSessions().catch((error) => window.alert(`Could not load history: ${error.message}`));
  }, [loadCompletedSessions]);

  const filtered = completedSessions.filter((sessionItem) => filter === 'all' || sessionItem.workoutType === filter);
  const nextWorkout = getSuggestedNextWorkout(completedSessions[0]?.workoutType);

  if (loading) {
    return <CenteredLoader label="Loading history" />;
  }

  return (
    <TabScreen>
      <ScreenContainer>
        <h1 className="text-[32px] font-bold tracking-[-0.05em] text-white">History</h1>

        <div className="flex gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              className={`rounded-full px-4 py-[9px] text-[13px] font-bold ${
                filter === item.id ? 'bg-[#ff6b35] text-white' : 'bg-[#1a1a1a] text-[#888888]'
              }`}
              onClick={() => setFilter(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-[14px]">
            {filtered.map((sessionItem) => (
              <HistoryCard key={sessionItem.id} session={sessionItem} />
            ))}
          </div>
        ) : (
          <EmptyState
            description={`Your next best move is ${workoutTypeLabels[nextWorkout]}. Finish it and it lands here.`}
            onPress={() => router.push('/start')}
            title="No workouts here yet"
            ctaLabel="Start Workout"
          />
        )}
      </ScreenContainer>
    </TabScreen>
  );
}

function HistoryCard({ session }: { session: WorkoutSessionWithExercises }) {
  const router = useRouter();

  return (
    <button className="w-full text-left active:opacity-80" onClick={() => router.push(`/workout/${session.id}/recap`)} type="button">
      <div className="space-y-[14px] rounded-xl border border-[#262626] bg-[#141414] p-5">
        <div className="flex items-start justify-between gap-[14px]">
          <div className="flex-1">
            <div className="text-[19px] font-bold text-white">{workoutTypeLabels[session.workoutType]}</div>
            <div className="mt-1.5 flex items-center gap-[7px] text-[13px] text-[#888888]">
              <Calendar size={15} />
              <span>{formatShortDate(session.endedAt ?? session.startedAt)}</span>
            </div>
          </div>
          {session.shareCardUrl ? (
            <Image alt="Share card thumbnail" className="rounded-xl bg-[#1a1a1a] object-cover" height={74} src={session.shareCardUrl} width={46} />
          ) : (
            <div className="flex size-[42px] items-center justify-center rounded-xl bg-[#262626]">
              <ImageIcon size={20} className="text-[#888888]" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-[10px]">
          <MiniStat icon={<Timer size={16} className="text-[#888888]" />} value={`${session.durationMinutes} min`} />
          <MiniStat icon={<TrendingUp size={16} className="text-[#10b981]" />} value={`${Math.round(session.totalVolume).toLocaleString()}`} />
          <MiniStat icon={<Hash size={16} className="text-[#888888]" />} value={`${session.totalSets}`} />
        </div>

        <div className="flex items-center justify-between border-t border-[#262626] pt-[14px]">
          <span className="flex-1 text-[13px] text-[#888888]">Top: {session.topLiftExercise ?? 'No lift yet'}</span>
          <span className="text-[15px] font-bold text-[#ff6b35]">{session.topLiftWeight || 0} kg</span>
        </div>
      </div>
    </button>
  );
}

function MiniStat({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-[#0a0a0a] px-2 py-[11px]">
      {icon}
      <div className="mt-[5px] text-[12px] font-bold text-white">{value}</div>
    </div>
  );
}
