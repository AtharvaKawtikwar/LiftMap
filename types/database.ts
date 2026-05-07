import { FitnessGoal } from './workout';

export interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  gym_name: string;
  monthly_fee: number;
  weekly_goal: number;
  fitness_goal: FitnessGoal;
  created_at: string;
  updated_at: string;
}
