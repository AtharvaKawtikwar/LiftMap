import type { Profile, ProfileInput } from '@/lib/liftmap/database';

export const demoProfile: Profile = {
  id: 'demo-profile',
  user_id: 'demo-user',
  full_name: 'Atharva',
  gym_name: 'LiftMap Gym',
  monthly_fee: 2000,
  weekly_goal: 4,
  fitness_goal: 'stay_consistent',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export function mergeProfile(profile: Profile, input: ProfileInput): Profile {
  return {
    ...profile,
    ...input,
    updated_at: new Date().toISOString(),
  };
}
