import { Dumbbell } from 'lucide-react';

import type { WorkoutTemplateExercise } from '@/lib/liftmap/exercise-library';

export function TemplateExerciseCard({ exercise }: { exercise: WorkoutTemplateExercise }) {
  return (
    <div className="flex items-center gap-[10px] py-[3px]">
      <Dumbbell size={16} className="text-[#888888]" />
      <div className="text-[15px] font-semibold text-[#888888]">{exercise.exerciseName}</div>
    </div>
  );
}
