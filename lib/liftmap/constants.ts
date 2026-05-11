import type { FitnessGoal, MuscleGroup, WorkoutType } from '@/lib/liftmap/types';

export const workoutTypeLabels: Record<WorkoutType, string> = {
  push: 'Push Day',
  pull: 'Pull Day',
  legs: 'Leg Day',
  full_body: 'Full Body',
  cardio: 'Cardio',
  custom: 'Custom',
};

export const workoutTypeSubtitles: Record<WorkoutType, string> = {
  push: 'Chest • Shoulders • Triceps',
  pull: 'Back • Biceps',
  legs: 'Quads • Hamstrings • Glutes',
  full_body: 'Everything in one clean sweep',
  cardio: 'Engine work • Sweat • Recovery',
  custom: 'Build your own LiftMap',
};

export const muscleLabels: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  biceps: 'Biceps',
  triceps: 'Triceps',
  abs: 'Abs',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  calves: 'Calves',
};

export const fitnessGoalLabels: Record<FitnessGoal, string> = {
  build_muscle: 'Build muscle',
  lose_fat: 'Lose fat',
  stay_consistent: 'Stay consistent',
  improve_strength: 'Improve strength',
  general_fitness: 'General fitness',
};

export const defaultQuote = 'Showed up. Put in the work.';

export const demoShareCardStats = {
  name: 'Atharva',
  workout: 'Push Day Complete',
  duration: 68,
  topLift: 80,
  topLiftExercise: 'Bench Press',
  volume: 8420,
  sets: 16,
  streakLabel: '3 Week Streak',
  focus: 'Chest • Triceps • Shoulders',
};
