import type { WorkoutSession } from '@/lib/liftmap/types';

const oneDay = 24 * 60 * 60 * 1000;

export function formatShortDate(value?: string | null) {
  if (!value) {
    return 'Today';
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(new Date(value));
}

export function formatWorkoutTime(value?: string | null) {
  if (!value) {
    return 'Just now';
  }

  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

export function isThisWeek(value: string) {
  const date = new Date(value);
  const now = new Date();
  const day = now.getDay() || 7;
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(now.getDate() - day + 1);

  return date >= weekStart;
}

export function isThisMonth(value: string) {
  const date = new Date(value);
  const now = new Date();

  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}

export function calculateCurrentStreak(sessions: WorkoutSession[]) {
  const completedDays = new Set(
    sessions
      .filter((session) => session.status === 'completed')
      .map((session) => new Date(session.endedAt ?? session.startedAt).toDateString()),
  );

  let streak = 0;
  let cursor = new Date();

  while (completedDays.has(cursor.toDateString())) {
    streak += 1;
    cursor = new Date(cursor.getTime() - oneDay);
  }

  return streak;
}
