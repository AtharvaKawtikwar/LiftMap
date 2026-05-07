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

export interface WorkoutSession {
  id: string;
  user_id: string;
  workout_type: WorkoutType;
  started_at: string;
  ended_at?: string;
  duration_minutes?: number;
  total_volume?: number;
  total_sets?: number;
  notes?: string;
  status?: 'active' | 'completed' | 'cancelled';
  ai_recap?: string;
  ai_caption?: string;
}

export interface WorkoutExercise {
  id: string;
  session_id: string;
  exercise_name: string;
  muscle_groups: MuscleGroup[];
  sets: number;
  reps: number;
  weight_kg?: number;
  rest_seconds?: number;
}

export interface ShareCard {
  id: string;
  session_id: string;
  image_url: string;
  created_at: string;
}