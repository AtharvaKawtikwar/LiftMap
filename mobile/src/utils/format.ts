import { featuredSession, profile } from '@/src/data/demo';
import type { ShareCardTemplateId } from '@/src/types';

export function formatVolume(value: number) {
  return `${value.toLocaleString('en-US')} kg`;
}

export function formatMoney(value: number) {
  return `₹${value.toFixed(2)}`;
}

export function buildShareCaption(templateId: ShareCardTemplateId) {
  if (templateId === 'streak-milestone') {
    return `${profile.streakDays} day LiftMap streak at ${profile.gym}. Momentum is the program.`;
  }

  if (templateId === 'weekly-recap') {
    return `${profile.weeklyCompleted}/${profile.weeklyGoal} workouts done this week with ${formatVolume(
      profile.totalVolume
    )} moved.`;
  }

  return `${featuredSession.title}: ${formatVolume(featuredSession.volume)}, ${
    featuredSession.durationMinutes
  } minutes, ${featuredSession.prCount} PRs. Logged on LiftMap.`;
}
