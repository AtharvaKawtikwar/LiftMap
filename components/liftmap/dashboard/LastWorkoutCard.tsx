'use client';

import { useRouter } from 'next/navigation';
import { Calendar, Hash, Timer, TrendingUp } from 'lucide-react';

import { AppCard } from '@/components/liftmap/common/AppCard';
import { formatShortDate } from '@/lib/liftmap/date';
import { workoutTypeLabels } from '@/lib/liftmap/constants';
import type { WorkoutSessionWithExercises } from '@/lib/liftmap/types';

type LastWorkoutCardProps = {
  session: WorkoutSessionWithExercises;
};

export function LastWorkoutCard({ session }: LastWorkoutCardProps) {
  const router = useRouter();

  return (
    <button className="w-full text-left" onClick={() => router.push(`/workout/${session.id}/recap`)} type="button">
      <AppCard className="gap-4 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-[19px] font-bold text-white">{workoutTypeLabels[session.workoutType]}</div>
            <div className="mt-1 flex items-center gap-[7px] text-[13px] text-[#888888]">
              <Calendar size={15} />
              <span>{formatShortDate(session.endedAt ?? session.startedAt)}</span>
            </div>
          </div>
          <div className="text-right text-[15px] font-bold text-[#ff6b35]">{session.topLiftWeight || 0} kg</div>
        </div>
        <div className="grid grid-cols-3 gap-[10px]">
          <MiniStat icon={<Timer size={16} className="text-[#888888]" />} value={`${session.durationMinutes} min`} />
          <MiniStat icon={<TrendingUp size={16} className="text-[#10b981]" />} value={`${Math.round(session.totalVolume).toLocaleString()}`} />
          <MiniStat icon={<Hash size={16} className="text-[#888888]" />} value={`${session.totalSets}`} />
        </div>
        <div className="flex items-center justify-between border-t border-[#262626] pt-4">
          <span className="flex-1 text-[13px] text-[#888888]">Top: {session.topLiftExercise ?? 'No lift yet'}</span>
          <span className="text-[15px] font-bold text-[#ff6b35]">View Recap</span>
        </div>
      </AppCard>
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
