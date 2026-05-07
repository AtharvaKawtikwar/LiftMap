import type { FitnessGoal, MuscleGroup, WorkoutType } from './workout';

export type Profile = {
  id: string;
  user_id: string;
  full_name: string | null;
  gym_name: string | null;
  monthly_fee: number | null;
  weekly_goal: number | null;
  fitness_goal: FitnessGoal | null;
  created_at: string | null;
  updated_at: string | null;
};

export type ProfileInput = {
  full_name?: string | null;
  gym_name?: string | null;
  monthly_fee?: number | null;
  weekly_goal?: number | null;
  fitness_goal?: FitnessGoal | null;
};

export type WorkoutSessionRow = {
  id: string;
  user_id: string;
  workout_type: WorkoutType;
  started_at: string;
  ended_at: string | null;
  duration_minutes: number | null;
  total_volume: number | null;
  total_sets: number | null;
  top_lift_weight: number | null;
  top_lift_exercise: string | null;
  ai_recap: string | null;
  ai_caption: string | null;
  status: string | null;
  workout_photo_url: string | null;
  share_card_url: string | null;
  created_at: string | null;
};

export type WorkoutExerciseRow = {
  id: string;
  session_id: string;
  user_id: string;
  exercise_name: string;
  muscle_group: MuscleGroup;
  sets: number;
  reps: number;
  weight: number;
  volume: number;
  created_at: string | null;
};

export type ShareCardRow = {
  id: string;
  user_id: string;
  session_id: string;
  image_url: string | null;
  card_type: string | null;
  caption: string | null;
  created_at: string | null;
};

export type GroupRow = {
  id: string;
  name: string;
  created_by: string;
  invite_code: string | null;
  weekly_goal: number | null;
  created_at: string | null;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Omit<Profile, 'user_id'>> & Pick<Profile, 'user_id'>;
        Update: Partial<Profile>;
        Relationships: [];
      };
      workout_sessions: {
        Row: WorkoutSessionRow;
        Insert: Partial<WorkoutSessionRow> & Pick<WorkoutSessionRow, 'user_id' | 'workout_type' | 'started_at'>;
        Update: Partial<WorkoutSessionRow>;
        Relationships: [];
      };
      workout_exercises: {
        Row: WorkoutExerciseRow;
        Insert: Partial<WorkoutExerciseRow> &
          Pick<WorkoutExerciseRow, 'session_id' | 'user_id' | 'exercise_name' | 'muscle_group' | 'sets' | 'reps' | 'weight' | 'volume'>;
        Update: Partial<WorkoutExerciseRow>;
        Relationships: [];
      };
      share_cards: {
        Row: ShareCardRow;
        Insert: Partial<ShareCardRow> & Pick<ShareCardRow, 'user_id' | 'session_id'>;
        Update: Partial<ShareCardRow>;
        Relationships: [];
      };
      groups: {
        Row: GroupRow;
        Insert: Partial<GroupRow> & Pick<GroupRow, 'name' | 'created_by'>;
        Update: Partial<GroupRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
