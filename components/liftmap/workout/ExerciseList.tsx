import { ActiveExerciseCard, type ExerciseGroup } from '@/components/liftmap/workout/ActiveExerciseCard';
import type { MuscleGroup, WorkoutExercise } from '@/lib/liftmap/types';

export function groupWorkoutExercises(exercises: WorkoutExercise[]): ExerciseGroup[] {
  const grouped = new Map<string, ExerciseGroup>();

  exercises.forEach((exercise) => {
    const key = `${exercise.exerciseName.trim().toLowerCase()}-${exercise.muscleGroup}`;
    const current = grouped.get(key);

    if (current) {
      current.entries.push(exercise);
      current.totalVolume += exercise.volume;
      current.totalSets += exercise.sets;
      current.topWeight = Math.max(current.topWeight, exercise.weight);
      return;
    }

    grouped.set(key, {
      key,
      exerciseName: exercise.exerciseName,
      muscleGroup: exercise.muscleGroup as MuscleGroup,
      entries: [exercise],
      totalVolume: exercise.volume,
      totalSets: exercise.sets,
      topWeight: exercise.weight,
    });
  });

  return Array.from(grouped.values());
}

export function ExerciseList({
  exercises,
  onAddSet,
  onDeleteGroup,
  deletingGroupKey,
}: {
  exercises: WorkoutExercise[];
  onAddSet: (group: ExerciseGroup) => void;
  onDeleteGroup: (group: ExerciseGroup) => void;
  deletingGroupKey?: string | null;
}) {
  const groups = groupWorkoutExercises(exercises);

  if (groups.length === 0) {
    return (
      <div className="rounded-[24px] border border-[#262626] bg-[#141414] p-[22px]">
        <div className="text-[18px] font-bold text-white">No exercises added yet</div>
        <div className="mt-1.5 text-[14px] leading-[21px] text-[#888888]">Tap Add Exercise to start building this workout.</div>
      </div>
    );
  }

  return (
    <div className="space-y-[14px]">
      {groups.map((group) => (
        <ActiveExerciseCard
          key={group.key}
          deleting={deletingGroupKey === group.key}
          group={group}
          onAddSet={onAddSet}
          onDelete={onDeleteGroup}
        />
      ))}
    </div>
  );
}
