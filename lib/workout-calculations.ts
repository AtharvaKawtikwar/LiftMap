import { WorkoutExercise, WorkoutType } from '@/types/workout';

/**
 * Calculate volume for a single exercise
 * Volume = sets * reps * weight, or sets * reps if weight is 0
 */
export function calculateExerciseVolume(sets: number, reps: number, weight: number): number {
  if (weight === 0) {
    return sets * reps;
  }
  return sets * reps * weight;
}

/**
 * Calculate total volume from an array of exercises
 */
export function calculateTotalVolume(exercises: WorkoutExercise[]): number {
  return exercises.reduce((total, exercise) => {
    const volume = calculateExerciseVolume(
      exercise.sets,
      exercise.reps,
      exercise.weight_kg || 0
    );
    return total + volume;
  }, 0);
}

/**
 * Calculate total sets from an array of exercises
 */
export function calculateTotalSets(exercises: WorkoutExercise[]): number {
  return exercises.reduce((total, exercise) => total + exercise.sets, 0);
}

/**
 * Calculate muscle summary from exercises
 * Returns object like { chest: 6, triceps: 4 } where values are total sets per muscle
 */
export function calculateMuscleSummary(exercises: WorkoutExercise[]): Record<string, number> {
  const summary: Record<string, number> = {};

  exercises.forEach((exercise) => {
    exercise.muscle_groups.forEach((muscle) => {
      summary[muscle] = (summary[muscle] || 0) + exercise.sets;
    });
  });

  return summary;
}

/**
 * Get suggested next workout based on last workout type
 * Rotation: push -> pull -> legs -> push
 * Others default to push
 */
export function getSuggestedNextWorkout(lastWorkoutType: WorkoutType): WorkoutType {
  switch (lastWorkoutType) {
    case 'push':
      return 'pull';
    case 'pull':
      return 'legs';
    case 'legs':
      return 'push';
    default:
      return 'push';
  }
}
