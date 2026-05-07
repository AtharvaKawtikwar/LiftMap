import type { MuscleGroup, WorkoutType } from '@/types/workout';

export type ExerciseDefinition = {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  workoutTypes: WorkoutType[];
  defaultSets: number;
  defaultReps: number;
};

export type WorkoutTemplateExercise = {
  exerciseName: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weight: number;
};

export const exerciseLibrary: ExerciseDefinition[] = [
  { id: 'bench-press', name: 'Bench Press', muscleGroup: 'chest', workoutTypes: ['push', 'full_body'], defaultSets: 3, defaultReps: 10 },
  { id: 'incline-dumbbell-press', name: 'Incline Dumbbell Press', muscleGroup: 'chest', workoutTypes: ['push'], defaultSets: 3, defaultReps: 10 },
  { id: 'dumbbell-bench-press', name: 'Dumbbell Bench Press', muscleGroup: 'chest', workoutTypes: ['push'], defaultSets: 3, defaultReps: 10 },
  { id: 'machine-chest-press', name: 'Machine Chest Press', muscleGroup: 'chest', workoutTypes: ['push'], defaultSets: 3, defaultReps: 12 },
  { id: 'cable-fly', name: 'Cable Fly', muscleGroup: 'chest', workoutTypes: ['push'], defaultSets: 3, defaultReps: 12 },
  { id: 'push-ups', name: 'Push-ups', muscleGroup: 'chest', workoutTypes: ['push', 'custom'], defaultSets: 3, defaultReps: 15 },
  { id: 'shoulder-press', name: 'Shoulder Press', muscleGroup: 'shoulders', workoutTypes: ['push', 'full_body'], defaultSets: 3, defaultReps: 10 },
  { id: 'dumbbell-shoulder-press', name: 'Dumbbell Shoulder Press', muscleGroup: 'shoulders', workoutTypes: ['push'], defaultSets: 3, defaultReps: 10 },
  { id: 'lateral-raise', name: 'Lateral Raise', muscleGroup: 'shoulders', workoutTypes: ['push'], defaultSets: 3, defaultReps: 15 },
  { id: 'front-raise', name: 'Front Raise', muscleGroup: 'shoulders', workoutTypes: ['push'], defaultSets: 3, defaultReps: 12 },
  { id: 'triceps-pushdown', name: 'Triceps Pushdown', muscleGroup: 'triceps', workoutTypes: ['push', 'full_body'], defaultSets: 3, defaultReps: 12 },
  { id: 'overhead-triceps-extension', name: 'Overhead Triceps Extension', muscleGroup: 'triceps', workoutTypes: ['push'], defaultSets: 3, defaultReps: 12 },
  { id: 'dips', name: 'Dips', muscleGroup: 'triceps', workoutTypes: ['push'], defaultSets: 3, defaultReps: 10 },
  { id: 'skull-crushers', name: 'Skull Crushers', muscleGroup: 'triceps', workoutTypes: ['push'], defaultSets: 3, defaultReps: 10 },

  { id: 'lat-pulldown', name: 'Lat Pulldown', muscleGroup: 'back', workoutTypes: ['pull', 'full_body'], defaultSets: 3, defaultReps: 10 },
  { id: 'pull-ups', name: 'Pull-ups', muscleGroup: 'back', workoutTypes: ['pull', 'custom'], defaultSets: 3, defaultReps: 8 },
  { id: 'seated-cable-row', name: 'Seated Cable Row', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 10 },
  { id: 'barbell-row', name: 'Barbell Row', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 10 },
  { id: 'dumbbell-row', name: 'Dumbbell Row', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 10 },
  { id: 't-bar-row', name: 'T-Bar Row', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 10 },
  { id: 'face-pull', name: 'Face Pull', muscleGroup: 'shoulders', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 15 },
  { id: 'rear-delt-fly', name: 'Rear Delt Fly', muscleGroup: 'shoulders', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 15 },
  { id: 'bicep-curl', name: 'Bicep Curl', muscleGroup: 'biceps', workoutTypes: ['pull', 'full_body'], defaultSets: 3, defaultReps: 12 },
  { id: 'hammer-curl', name: 'Hammer Curl', muscleGroup: 'biceps', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 12 },
  { id: 'preacher-curl', name: 'Preacher Curl', muscleGroup: 'biceps', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 10 },
  { id: 'cable-curl', name: 'Cable Curl', muscleGroup: 'biceps', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 12 },
  { id: 'shrugs', name: 'Shrugs', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 12 },
  { id: 'deadlift', name: 'Deadlift', muscleGroup: 'back', workoutTypes: ['pull'], defaultSets: 3, defaultReps: 5 },

  { id: 'squat', name: 'Squat', muscleGroup: 'quads', workoutTypes: ['legs', 'full_body'], defaultSets: 3, defaultReps: 8 },
  { id: 'leg-press', name: 'Leg Press', muscleGroup: 'quads', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 12 },
  { id: 'leg-extension', name: 'Leg Extension', muscleGroup: 'quads', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 12 },
  { id: 'lunges', name: 'Lunges', muscleGroup: 'quads', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 12 },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', muscleGroup: 'quads', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 10 },
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', muscleGroup: 'hamstrings', workoutTypes: ['legs', 'full_body'], defaultSets: 3, defaultReps: 10 },
  { id: 'leg-curl', name: 'Leg Curl', muscleGroup: 'hamstrings', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 12 },
  { id: 'hip-thrust', name: 'Hip Thrust', muscleGroup: 'glutes', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 10 },
  { id: 'glute-bridge', name: 'Glute Bridge', muscleGroup: 'glutes', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 12 },
  { id: 'calf-raise', name: 'Calf Raise', muscleGroup: 'calves', workoutTypes: ['legs'], defaultSets: 4, defaultReps: 15 },
  { id: 'seated-calf-raise', name: 'Seated Calf Raise', muscleGroup: 'calves', workoutTypes: ['legs'], defaultSets: 4, defaultReps: 15 },
  { id: 'hack-squat', name: 'Hack Squat', muscleGroup: 'quads', workoutTypes: ['legs'], defaultSets: 3, defaultReps: 10 },

  { id: 'plank', name: 'Plank', muscleGroup: 'abs', workoutTypes: ['full_body', 'custom'], defaultSets: 3, defaultReps: 45 },
  { id: 'crunches', name: 'Crunches', muscleGroup: 'abs', workoutTypes: ['custom'], defaultSets: 3, defaultReps: 20 },
  { id: 'leg-raises', name: 'Leg Raises', muscleGroup: 'abs', workoutTypes: ['custom'], defaultSets: 3, defaultReps: 15 },
  { id: 'cable-crunch', name: 'Cable Crunch', muscleGroup: 'abs', workoutTypes: ['custom'], defaultSets: 3, defaultReps: 12 },
  { id: 'russian-twists', name: 'Russian Twists', muscleGroup: 'abs', workoutTypes: ['custom'], defaultSets: 3, defaultReps: 20 },
  { id: 'mountain-climbers', name: 'Mountain Climbers', muscleGroup: 'abs', workoutTypes: ['custom', 'cardio'], defaultSets: 3, defaultReps: 30 },
  { id: 'hanging-leg-raise', name: 'Hanging Leg Raise', muscleGroup: 'abs', workoutTypes: ['custom'], defaultSets: 3, defaultReps: 12 },

  { id: 'treadmill', name: 'Treadmill', muscleGroup: 'abs', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 20 },
  { id: 'cycling', name: 'Cycling', muscleGroup: 'abs', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 20 },
  { id: 'stair-climber', name: 'Stair Climber', muscleGroup: 'quads', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 15 },
  { id: 'rowing-machine', name: 'Rowing Machine', muscleGroup: 'back', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 15 },
  { id: 'elliptical', name: 'Elliptical', muscleGroup: 'quads', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 20 },
  { id: 'skipping', name: 'Skipping', muscleGroup: 'calves', workoutTypes: ['cardio'], defaultSets: 3, defaultReps: 60 },
  { id: 'incline-walk', name: 'Incline Walk', muscleGroup: 'calves', workoutTypes: ['cardio'], defaultSets: 1, defaultReps: 20 },
  { id: 'hiit', name: 'HIIT', muscleGroup: 'abs', workoutTypes: ['cardio', 'custom'], defaultSets: 5, defaultReps: 45 },
];

const templateNames: Record<WorkoutType, string[]> = {
  push: ['Bench Press', 'Incline Dumbbell Press', 'Shoulder Press', 'Cable Fly', 'Triceps Pushdown', 'Lateral Raise'],
  pull: ['Lat Pulldown', 'Seated Cable Row', 'Dumbbell Row', 'Face Pull', 'Bicep Curl', 'Hammer Curl'],
  legs: ['Squat', 'Leg Press', 'Romanian Deadlift', 'Leg Curl', 'Leg Extension', 'Calf Raise'],
  full_body: ['Squat', 'Bench Press', 'Lat Pulldown', 'Shoulder Press', 'Romanian Deadlift', 'Plank'],
  cardio: ['Treadmill', 'Cycling', 'Rowing Machine'],
  custom: [],
};

export const workoutTemplates: Record<WorkoutType, WorkoutTemplateExercise[]> = Object.fromEntries(
  Object.entries(templateNames).map(([workoutType, names]) => [
    workoutType,
    names
      .map((name) => findExerciseByName(name))
      .filter((exercise): exercise is ExerciseDefinition => Boolean(exercise))
      .map((exercise) => ({
        exerciseName: exercise.name,
        muscleGroup: exercise.muscleGroup,
        sets: exercise.defaultSets,
        reps: exercise.defaultReps,
        weight: 0,
      })),
  ]),
) as Record<WorkoutType, WorkoutTemplateExercise[]>;

export function getExercisesByWorkoutType(workoutType?: WorkoutType | null) {
  if (!workoutType) {
    return [];
  }

  return exerciseLibrary.filter((exercise) => exercise.workoutTypes.includes(workoutType));
}

export function getDefaultTemplateForWorkoutType(workoutType: WorkoutType) {
  return workoutTemplates[workoutType] ?? [];
}

export function findExerciseByName(name: string) {
  const normalized = name.trim().toLowerCase();
  return exerciseLibrary.find((exercise) => exercise.name.toLowerCase() === normalized);
}
