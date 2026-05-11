import { ArrowRight, Dumbbell } from 'lucide-react';

import { AppCard } from '@/components/liftmap/common/AppCard';
import { workoutTypeLabels, workoutTypeSubtitles } from '@/lib/liftmap/constants';
import type { WorkoutType } from '@/lib/liftmap/types';

type SuggestedWorkoutCardProps = {
  workoutType: WorkoutType;
  onPress: () => void;
};

export function SuggestedWorkoutCard({ workoutType, onPress }: SuggestedWorkoutCardProps) {
  return (
    <button className="w-full text-left" onClick={onPress} type="button">
      <AppCard className="flex items-center gap-4 p-5">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[#262626] text-[#ff6b35]">
          <Dumbbell size={22} strokeWidth={2.4} />
        </div>
        <div className="flex-1">
          <div className="text-[18px] font-bold text-white">{workoutTypeLabels[workoutType]}</div>
          <div className="mt-1 text-[14px] text-[#888888]">{workoutTypeSubtitles[workoutType]}</div>
        </div>
        <ArrowRight size={18} className="text-[#888888]" />
      </AppCard>
    </button>
  );
}
