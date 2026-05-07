import { WorkoutSession } from '@/types/workout';

const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Calculate cost per workout
 * Returns monthly fee divided by visits, or 0 if no visits
 */
export function calculateCostPerWorkout(monthlyFee: number, visitsThisMonth: number): number {
  if (visitsThisMonth === 0) {
    return 0;
  }
  return monthlyFee / visitsThisMonth;
}

/**
 * Get the start and end dates of the current week (Monday to Sunday)
 */
export function getCurrentWeekRange(): { start: Date; end: Date } {
  const start = getWeekStart(new Date());

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

function getWeekStart(date: Date): Date {
  const start = new Date(date);
  const dayOfWeek = start.getDay();
  const diff = start.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  start.setDate(diff);
  start.setHours(0, 0, 0, 0);

  return start;
}

/**
 * Count workouts completed this week
 */
export function countWorkoutsThisWeek(sessions: WorkoutSession[]): number {
  const { start, end } = getCurrentWeekRange();

  return sessions.filter((session) => {
    const sessionDate = new Date(session.started_at);
    return sessionDate >= start && sessionDate <= end;
  }).length;
}

/**
 * Count workouts completed this month
 */
export function countWorkoutsThisMonth(sessions: WorkoutSession[]): number {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

  return sessions.filter((session) => {
    const sessionDate = new Date(session.started_at);
    return sessionDate >= startOfMonth && sessionDate <= endOfMonth;
  }).length;
}

/**
 * Calculate current weekly streak (consecutive weeks with at least one workout)
 */
export function calculateCurrentStreak(sessions: WorkoutSession[]): number {
  if (sessions.length === 0) return 0;

  const completedWeekStarts = new Set(
    sessions.map((session) => getWeekStart(new Date(session.started_at)).getTime())
  );
  let streak = 0;
  let weekStart = getWeekStart(new Date()).getTime();

  while (completedWeekStarts.has(weekStart)) {
    streak++;
    weekStart -= WEEK_IN_MS;
  }

  return streak;
}
