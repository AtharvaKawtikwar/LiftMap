import { isThisMonth, isThisWeek } from '@/lib/liftmap/date';
import type { MuscleGroup, WorkoutExercise, WorkoutSession, WorkoutType } from '@/lib/liftmap/types';

export function calculateExerciseVolume(sets: number, reps: number, weight: number) {
  const safeSets = Number.isFinite(sets) ? Math.max(0, sets) : 0;
  const safeReps = Number.isFinite(reps) ? Math.max(0, reps) : 0;
  const safeWeight = Number.isFinite(weight) ? Math.max(0, weight) : 0;

  if (safeWeight > 0) {
    return safeSets * safeReps * safeWeight;
  }

  return safeSets * safeReps;
}

export function calculateTotalVolume(exercises: WorkoutExercise[]) {
  return exercises.reduce((total, exercise) => total + exercise.volume, 0);
}

export function calculateTotalSets(exercises: WorkoutExercise[]) {
  return exercises.reduce((total, exercise) => total + exercise.sets, 0);
}

export function calculateTopLift(exercises: WorkoutExercise[]) {
  const topLift = exercises.reduce<WorkoutExercise | null>((top, exercise) => {
    if (!top || exercise.weight > top.weight) {
      return exercise;
    }

    return top;
  }, null);

  return {
    weight: topLift?.weight ?? 0,
    exerciseName: topLift?.exerciseName ?? null,
  };
}

export function calculateMuscleSummary(exercises: WorkoutExercise[]) {
  return exercises.reduce<Partial<Record<MuscleGroup, number>>>((summary, exercise) => {
    summary[exercise.muscleGroup] = (summary[exercise.muscleGroup] ?? 0) + exercise.sets;
    return summary;
  }, {});
}

export function calculateCostPerWorkout(monthlyFee?: number | null, visitsThisMonth = 0) {
  if (!monthlyFee || visitsThisMonth <= 0) {
    return 0;
  }

  return monthlyFee / visitsThisMonth;
}

export function countWorkoutsThisWeek(sessions: WorkoutSession[]) {
  return sessions.filter((session) => session.status === 'completed' && isThisWeek(session.endedAt ?? session.startedAt)).length;
}

export function countWorkoutsThisMonth(sessions: WorkoutSession[]) {
  return sessions.filter((session) => session.status === 'completed' && isThisMonth(session.endedAt ?? session.startedAt)).length;
}

export function getSuggestedNextWorkout(lastWorkoutType?: WorkoutType | null): WorkoutType {
  switch (lastWorkoutType) {
    case 'push':
      return 'pull';
    case 'pull':
      return 'legs';
    case 'legs':
      return 'push';
    case 'full_body':
    case 'custom':
    case 'cardio':
    default:
      return 'push';
  }
}
