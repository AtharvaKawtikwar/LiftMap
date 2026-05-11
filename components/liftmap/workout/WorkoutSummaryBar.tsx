import { AppButton } from '@/components/liftmap/common/AppButton';

export function WorkoutSummaryBar({ onFinish, loading }: { totalVolume: number; totalSets: number; onFinish: () => void; loading?: boolean }) {
  return (
    <div className="sticky bottom-0 mx-auto w-full max-w-[448px] border-t-2 border-[#262626] bg-[#0a0a0a] px-6 pb-4 pt-[14px]">
      <AppButton className="w-full" loading={loading} onClick={onFinish} title="Finish Workout" />
    </div>
  );
}
