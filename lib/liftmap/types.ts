export type WorkoutType = 'push' | 'pull' | 'legs' | 'full_body' | 'cardio' | 'custom';

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'abs'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves';

export type FitnessGoal =
  | 'build_muscle'
  | 'lose_fat'
  | 'stay_consistent'
  | 'improve_strength'
  | 'general_fitness';

export type WorkoutStatus = 'active' | 'completed' | 'cancelled';

export type WorkoutExercise = {
  id: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weight: number;
  volume: number;
};

export type WorkoutSession = {
  id: string;
  workoutType: WorkoutType;
  startedAt: string;
  endedAt?: string | null;
  durationMinutes: number;
  totalVolume: number;
  totalSets: number;
  topLiftWeight: number;
  topLiftExercise?: string | null;
  status: WorkoutStatus;
};

export type WorkoutSessionWithExercises = WorkoutSession & {
  exercises: WorkoutExercise[];
  aiRecap?: string | null;
  aiCaption?: string | null;
  workoutPhotoUrl?: string | null;
  shareCardUrl?: string | null;
};

export type ShareCardTemplate = 'photo' | 'minimal' | 'muscle_map';
