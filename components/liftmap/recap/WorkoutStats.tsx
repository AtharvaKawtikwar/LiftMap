import { Flame, Hash, Timer, TrendingUp } from 'lucide-react';

import type { WorkoutSessionWithExercises } from '@/lib/liftmap/types';

export function WorkoutStats({ session, streak = 0 }: { session: WorkoutSessionWithExercises; streak?: number }) {
  return (
    <div className="grid grid-cols-2 gap-[14px]">
      <RecapStat icon={<Timer size={22} className="text-[#888888]" />} label="Duration" value={`${session.durationMinutes} min`} />
      <RecapStat icon={<Flame size={22} className="text-[#ff6b35]" />} label="Day streak" value={`${Math.max(streak, 1)}`} />
      <RecapStat icon={<TrendingUp size={22} className="text-[#10b981]" />} label="Total kg" value={Math.round(session.totalVolume).toLocaleString()} />
      <RecapStat icon={<Hash size={22} className="text-[#888888]" />} label="Total sets" value={`${session.totalSets}`} />
    </div>
  );
}

function RecapStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-center rounded-xl bg-[#0a0a0a] px-4 py-4 text-center">
      <div className="flex flex-col items-center">
        {icon}
        <div className="mt-2 text-[24px] font-bold text-white">{value}</div>
        <div className="mt-1 text-[13px] text-[#888888]">{label}</div>
      </div>
    </div>
  );
}
