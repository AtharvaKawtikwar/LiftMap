import { gradients, palette } from '@/src/theme';
import type { FeedPost, Profile, ShareCardTemplate, WorkoutSession } from '@/src/types';

export const profile: Profile = {
  name: 'Atharva',
  handle: '@atharva.lifts',
  gym: 'Iron Republic',
  initials: 'AK',
  streakDays: 18,
  weeklyGoal: 4,
  weeklyCompleted: 3,
  costPerWorkout: 7.42,
  monthlyFee: 89,
  totalVolume: 22480,
  prs: 6,
};

export const featuredSession: WorkoutSession = {
  id: 'push-strength',
  title: 'Push Strength',
  date: 'Today',
  durationMinutes: 64,
  volume: 22480,
  prCount: 2,
  intensity: 'beast',
  exercises: [
    {
      id: 'bench',
      name: 'Barbell Bench Press',
      muscle: 'Chest',
      note: 'Top set moved clean. Add 5 lb next week.',
      sets: [
        { id: 'bench-1', reps: 8, weight: 155 },
        { id: 'bench-2', reps: 6, weight: 175 },
        { id: 'bench-3', reps: 5, weight: 185 },
        { id: 'bench-4', reps: 3, weight: 195 },
      ],
    },
    {
      id: 'incline',
      name: 'Incline Dumbbell Press',
      muscle: 'Upper chest',
      sets: [
        { id: 'incline-1', reps: 10, weight: 60 },
        { id: 'incline-2', reps: 10, weight: 60 },
        { id: 'incline-3', reps: 8, weight: 65 },
      ],
    },
    {
      id: 'press',
      name: 'Seated Shoulder Press',
      muscle: 'Shoulders',
      sets: [
        { id: 'press-1', reps: 10, weight: 95 },
        { id: 'press-2', reps: 8, weight: 105 },
        { id: 'press-3', reps: 6, weight: 115 },
      ],
    },
    {
      id: 'triceps',
      name: 'Cable Triceps Extension',
      muscle: 'Triceps',
      sets: [
        { id: 'triceps-1', reps: 14, weight: 55 },
        { id: 'triceps-2', reps: 12, weight: 60 },
        { id: 'triceps-3', reps: 12, weight: 60 },
      ],
    },
  ],
};

export const historySessions: WorkoutSession[] = [
  featuredSession,
  {
    id: 'leg-day',
    title: 'Leg Day',
    date: 'Yesterday',
    durationMinutes: 58,
    volume: 28620,
    prCount: 1,
    intensity: 'hard',
    exercises: [
      {
        id: 'squat',
        name: 'Back Squat',
        muscle: 'Quads',
        sets: [
          { id: 'squat-1', reps: 8, weight: 185 },
          { id: 'squat-2', reps: 6, weight: 205 },
          { id: 'squat-3', reps: 5, weight: 225 },
        ],
      },
    ],
  },
  {
    id: 'pull-volume',
    title: 'Pull Volume',
    date: 'Mon',
    durationMinutes: 52,
    volume: 18390,
    prCount: 0,
    intensity: 'steady',
    exercises: [
      {
        id: 'row',
        name: 'Chest Supported Row',
        muscle: 'Back',
        sets: [
          { id: 'row-1', reps: 12, weight: 95 },
          { id: 'row-2', reps: 12, weight: 105 },
          { id: 'row-3', reps: 10, weight: 115 },
        ],
      },
    ],
  },
];

export const shareTemplates: ShareCardTemplate[] = [
  {
    id: 'workout-complete',
    title: 'Workout Complete',
    kicker: 'The sweat receipt',
    label: 'Finished strong',
    accent: palette.orange,
    gradient: gradients.burn,
    captionHook: 'Logged the work. Numbers do not lie.',
  },
  {
    id: 'streak-milestone',
    title: 'Streak Milestone',
    kicker: 'Consistency card',
    label: '18 days locked',
    accent: palette.green,
    gradient: gradients.mint,
    captionHook: 'Stacked another day. Momentum is the program.',
  },
  {
    id: 'weekly-recap',
    title: 'Weekly Recap',
    kicker: 'Week in motion',
    label: '3 of 4 done',
    accent: palette.yellow,
    gradient: [palette.yellow, palette.orange] as const,
    captionHook: 'A full week of reps, receipts, and tiny wins.',
  },
];

export const squadFeed: FeedPost[] = [
  {
    id: 'maya',
    athlete: 'Maya Chen',
    initials: 'MC',
    gym: 'North Barbell',
    title: 'Leg day survived',
    metric: '31,240 lb',
    caption: 'New squat triple and absolutely no stairs for 24 hours.',
    template: 'workout-complete',
    reactions: 42,
    comments: 8,
    timeAgo: '12m',
  },
  {
    id: 'dev',
    athlete: 'Dev Patel',
    initials: 'DP',
    gym: 'Warehouse Fit',
    title: '30 day streak',
    metric: '30 days',
    caption: 'Tiny daily promise. Loud result.',
    template: 'streak-milestone',
    reactions: 77,
    comments: 14,
    timeAgo: '1h',
  },
  {
    id: 'sam',
    athlete: 'Sam Rivera',
    initials: 'SR',
    gym: 'Atlas Club',
    title: 'Week closed',
    metric: '4/4',
    caption: 'Best week since January. Sharing so future me cannot negotiate.',
    template: 'weekly-recap',
    reactions: 35,
    comments: 5,
    timeAgo: '3h',
  },
];
