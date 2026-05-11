import { AppCard } from '@/components/liftmap/common/AppCard';
import { TemplateExerciseCard } from '@/components/liftmap/workout/TemplateExerciseCard';
import type { WorkoutTemplateExercise } from '@/lib/liftmap/exercise-library';

export function WorkoutTemplatePreview({ exercises }: { exercises: WorkoutTemplateExercise[] }) {
  if (exercises.length === 0) {
    return null;
  }

  return (
    <AppCard className="gap-3">
      <div className="text-[18px] font-bold text-white">Template Preview</div>
      <div className="space-y-2">
        {exercises.slice(0, 6).map((exercise) => (
          <TemplateExerciseCard key={exercise.exerciseName} exercise={exercise} />
        ))}
      </div>
    </AppCard>
  );
}
