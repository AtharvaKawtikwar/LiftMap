export type ShareCardTemplateId = 'workout-complete' | 'streak-milestone' | 'weekly-recap';

export type ShareCardTemplate = {
  id: ShareCardTemplateId;
  title: string;
  kicker: string;
  label: string;
  accent: string;
  gradient: readonly [string, string, ...string[]];
  captionHook: string;
};

export type Profile = {
  name: string;
  handle: string;
  gym: string;
  initials: string;
  streakDays: number;
  weeklyGoal: number;
  weeklyCompleted: number;
  costPerWorkout: number;
  monthlyFee: number;
  totalVolume: number;
  prs: number;
};

export type WorkoutSet = {
  id: string;
  reps: number;
  weight: number;
};

export type WorkoutExercise = {
  id: string;
  name: string;
  muscle: string;
  sets: WorkoutSet[];
  note?: string;
};

export type WorkoutSession = {
  id: string;
  title: string;
  date: string;
  durationMinutes: number;
  volume: number;
  exercises: WorkoutExercise[];
  prCount: number;
  intensity: 'steady' | 'hard' | 'beast';
};

export type FeedPost = {
  id: string;
  athlete: string;
  initials: string;
  gym: string;
  title: string;
  metric: string;
  caption: string;
  template: ShareCardTemplateId;
  reactions: number;
  comments: number;
  timeAgo: string;
};
