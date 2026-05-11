import { AppCard } from '@/components/liftmap/common/AppCard';

type WeeklyProgressCardProps = {
  completed: number;
  goal: number;
};

export function WeeklyProgressCard({ completed, goal }: WeeklyProgressCardProps) {
  const ratio = Math.max(0, Math.min(100, (completed / Math.max(goal, 1)) * 100));
  const remaining = Math.max(0, goal - completed);

  return (
    <AppCard className="gap-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[18px] font-bold text-white">This Week</h2>
        <span className="text-[13px] font-bold text-[#888888]">
          {completed}/{goal} workouts
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#262626]">
        <div className="h-full rounded-full bg-[#ff6b35]" style={{ width: `${ratio}%` }} />
      </div>
      <p className="text-[14px] text-[#888888]">
        {remaining > 0 ? `${remaining} more workout${remaining === 1 ? '' : 's'} keeps your momentum alive.` : 'Weekly goal complete. Keep stacking proof.'}
      </p>
    </AppCard>
  );
}
