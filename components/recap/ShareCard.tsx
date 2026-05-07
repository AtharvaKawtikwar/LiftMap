import { forwardRef } from 'react';
import {
  CalendarDays,
  Dumbbell,
  Flame,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

import {
  calculateTotalSets,
  calculateTotalVolume,
  calculateMuscleSummary,
} from '@/lib/workout-calculations';
import {
  calculateCurrentStreak,
  countWorkoutsThisWeek,
} from '@/lib/streak-calculations';
import { cn } from '@/lib/utils';
import { Profile } from '@/types/database';
import { WorkoutExercise, WorkoutSession } from '@/types/workout';

export type ShareCardTemplate = 'workout-complete' | 'streak-milestone' | 'weekly-recap';

export interface ShareCardPrivacy {
  showName: boolean;
  showGym: boolean;
  showVolume: boolean;
  showPhoto: boolean;
}

export const shareCardTemplates: {
  id: ShareCardTemplate;
  label: string;
  description: string;
}[] = [
  {
    id: 'workout-complete',
    label: 'Workout Complete',
    description: 'Hero photo, big session stats, best for Stories.',
  },
  {
    id: 'streak-milestone',
    label: 'Streak Milestone',
    description: 'A poster for keeping the chain alive.',
  },
  {
    id: 'weekly-recap',
    label: 'Weekly Recap',
    description: 'Progress bars and totals for a weekly flex.',
  },
];

interface ShareCardProps {
  session: WorkoutSession;
  exercises: WorkoutExercise[];
  profile?: Profile | null;
  sessions?: WorkoutSession[];
  template?: ShareCardTemplate;
  photoUrl?: string | null;
  privacy?: ShareCardPrivacy;
}

interface ShareStats {
  workoutTitle: string;
  date: string;
  duration: string;
  totalSets: number;
  totalVolume: number;
  topMuscles: string[];
  currentStreak: number;
  weeklyCompleted: number;
  weeklyTotalMinutes: number;
  weeklyTotalVolume: number;
  weeklyBars: number[];
}

const defaultPrivacy: ShareCardPrivacy = {
  showName: true,
  showGym: true,
  showVolume: true,
  showPhoto: true,
};

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) return `${hours}h${mins ? ` ${mins}m` : ''}`;
  return `${mins}m`;
}

function formatCompactNumber(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}m`;
  if (value >= 10000) return `${Math.round(value / 1000)}k`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return value.toLocaleString();
}

function formatWorkoutType(type: string) {
  return type.replace('_', ' ');
}

function getWeekStart(date: Date) {
  const start = new Date(date);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1);
  start.setDate(diff);
  start.setHours(0, 0, 0, 0);
  return start;
}

function getWeekSessions(sessions: WorkoutSession[], anchorDate: string) {
  const start = getWeekStart(new Date(anchorDate));
  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return sessions.filter((item) => {
    const startedAt = new Date(item.started_at);
    return startedAt >= start && startedAt < end;
  });
}

function getWeeklyBars(sessions: WorkoutSession[], anchorDate: string) {
  const start = getWeekStart(new Date(anchorDate));

  return Array.from({ length: 7 }, (_, index) => {
    const dayStart = new Date(start);
    dayStart.setDate(start.getDate() + index);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayStart.getDate() + 1);

    return sessions.filter((item) => {
      const startedAt = new Date(item.started_at);
      return startedAt >= dayStart && startedAt < dayEnd;
    }).length;
  });
}

function getShareStats(
  session: WorkoutSession,
  exercises: WorkoutExercise[],
  sessions: WorkoutSession[] = []
): ShareStats {
  const allSessions = sessions.length > 0 ? sessions : [session];
  const weekSessions = getWeekSessions(allSessions, session.started_at);
  const muscleSummary = calculateMuscleSummary(exercises);
  const topMuscles = Object.entries(muscleSummary)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([muscle]) => muscle.replace('_', ' '));

  return {
    workoutTitle: formatWorkoutType(session.workout_type),
    date: new Date(session.started_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    duration: formatDuration(session.duration_minutes || 0),
    totalSets: calculateTotalSets(exercises),
    totalVolume: calculateTotalVolume(exercises),
    topMuscles: topMuscles.length > 0 ? topMuscles : [formatWorkoutType(session.workout_type)],
    currentStreak: calculateCurrentStreak(allSessions),
    weeklyCompleted: countWorkoutsThisWeek(allSessions),
    weeklyTotalMinutes: weekSessions.reduce((sum, item) => sum + (item.duration_minutes || 0), 0),
    weeklyTotalVolume: weekSessions.reduce((sum, item) => sum + (item.total_volume || 0), 0),
    weeklyBars: getWeeklyBars(allSessions, session.started_at),
  };
}

export function buildShareCaption({
  template,
  session,
  exercises,
  sessions = [],
}: {
  template: ShareCardTemplate;
  session: WorkoutSession;
  exercises: WorkoutExercise[];
  sessions?: WorkoutSession[];
}) {
  const stats = getShareStats(session, exercises, sessions);

  if (template === 'streak-milestone') {
    return `Kept the chain alive: ${stats.currentStreak || 1} week streak. ${stats.workoutTitle} done on LiftMap.`;
  }

  if (template === 'weekly-recap') {
    return `Weekly recap: ${stats.weeklyCompleted} workouts, ${formatDuration(stats.weeklyTotalMinutes)}, ${formatCompactNumber(stats.weeklyTotalVolume)} volume.`;
  }

  return `${stats.workoutTitle} complete: ${stats.duration}, ${stats.totalSets} sets, ${formatCompactNumber(stats.totalVolume)} volume.`;
}

function PhotoSurface({
  photoUrl,
  enabled,
  className,
  children,
}: {
  photoUrl?: string | null;
  enabled: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-linear-to-br from-[#ff9140] via-[#b8bd62] to-[#28d96d]',
        className
      )}
      style={
        photoUrl && enabled
          ? {
              backgroundImage: `linear-gradient(180deg, rgba(8,8,8,0.05), rgba(8,8,8,0.78)), url("${photoUrl}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_10%,rgba(255,255,255,0.28),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(0,240,128,0.24),transparent_30%)]" />
      {children}
    </div>
  );
}

function PosterShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative h-[586px] w-[330px] overflow-hidden rounded-[32px] border border-[#282828] bg-[#080808] text-white shadow-2xl',
        className
      )}
    >
      {children}
    </div>
  );
}

function BrandLine({
  profile,
  privacy,
}: {
  profile?: Profile | null;
  privacy: ShareCardPrivacy;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/70">
          LiftMap
        </p>
        {privacy.showName && profile?.full_name ? (
          <p className="mt-1 max-w-[190px] truncate text-[15px] font-black">{profile.full_name}</p>
        ) : null}
      </div>
      <div className="flex size-11 items-center justify-center rounded-full bg-white/18 text-white backdrop-blur">
        <Dumbbell className="size-6" strokeWidth={2.6} />
      </div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-[#111]/78 p-4 backdrop-blur">
      <div className="text-[23px] font-black leading-none tracking-[-0.06em]">{value}</div>
      <p className="mt-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#aeb4bf]">
        {label}
      </p>
    </div>
  );
}

function WorkoutCompleteCard({
  session,
  exercises,
  profile,
  sessions,
  photoUrl,
  privacy,
}: Required<Pick<ShareCardProps, 'session' | 'exercises'>> &
  Pick<ShareCardProps, 'profile' | 'sessions' | 'photoUrl'> & {
    privacy: ShareCardPrivacy;
  }) {
  const stats = getShareStats(session, exercises, sessions);

  return (
    <PosterShell>
      <PhotoSurface photoUrl={photoUrl} enabled={privacy.showPhoto} className="absolute inset-x-0 top-0 h-[360px]">
        <div className="relative z-10 flex h-full flex-col justify-between p-6">
          <BrandLine profile={profile} privacy={privacy} />
          <div>
            <div className="mb-3 inline-flex items-center rounded-full bg-[#ff6333] px-3 py-1 text-[12px] font-black uppercase tracking-[0.12em]">
              Workout complete
            </div>
            <h1 className="max-w-[260px] text-[52px] font-black capitalize leading-[0.88] tracking-[-0.08em]">
              {stats.workoutTitle}
            </h1>
          </div>
        </div>
      </PhotoSurface>

      <div className="absolute inset-x-0 bottom-0 z-20 rounded-t-[30px] bg-[#080808] p-6">
        <div className="grid grid-cols-3 gap-3">
          <StatPill label="Time" value={stats.duration} />
          <StatPill label="Sets" value={stats.totalSets} />
          <StatPill
            label="Volume"
            value={privacy.showVolume ? formatCompactNumber(stats.totalVolume) : 'Hidden'}
          />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
          <div>
            <p className="text-[13px] font-bold text-[#aeb4bf]">{stats.date}</p>
            {privacy.showGym && profile?.gym_name ? (
              <p className="mt-1 max-w-[180px] truncate text-[13px] font-bold text-[#aeb4bf]">
                {profile.gym_name}
              </p>
            ) : null}
          </div>
          <div className="text-right">
            <p className="text-[14px] font-black text-[#00f080]">{stats.topMuscles[0]}</p>
            <p className="mt-1 text-[12px] font-bold text-[#aeb4bf]">top muscle</p>
          </div>
        </div>
      </div>
    </PosterShell>
  );
}

function StreakMilestoneCard({
  session,
  exercises,
  profile,
  sessions,
  photoUrl,
  privacy,
}: Required<Pick<ShareCardProps, 'session' | 'exercises'>> &
  Pick<ShareCardProps, 'profile' | 'sessions' | 'photoUrl'> & {
    privacy: ShareCardPrivacy;
  }) {
  const stats = getShareStats(session, exercises, sessions);
  const streak = stats.currentStreak || 1;

  return (
    <PosterShell className="border-[#4a2317] bg-[#090909]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,99,51,0.34),transparent_34%),radial-gradient(circle_at_80%_80%,rgba(0,240,128,0.18),transparent_34%)]" />

      <div className="relative z-10 flex h-full flex-col p-6">
        <BrandLine profile={profile} privacy={privacy} />

        <div className="mt-8 flex justify-center">
          <PhotoSurface
            photoUrl={photoUrl}
            enabled={privacy.showPhoto}
            className="flex size-[172px] items-center justify-center rounded-full border-[7px] border-[#ff6333]"
          >
            {!photoUrl || !privacy.showPhoto ? (
              <Flame className="relative z-10 size-20 text-white" strokeWidth={2.6} />
            ) : null}
          </PhotoSurface>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[13px] font-black uppercase tracking-[0.24em] text-[#ff6333]">
            Streak saved
          </p>
          <div className="mt-3 text-[112px] font-black leading-[0.82] tracking-[-0.1em]">
            {streak}
          </div>
          <h1 className="mt-3 text-[33px] font-black leading-none tracking-[-0.06em]">
            week streak
          </h1>
          <p className="mx-auto mt-4 max-w-[240px] text-[16px] font-bold leading-snug text-[#b7beca]">
            {stats.workoutTitle} locked in. The chain stays alive.
          </p>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3">
          <StatPill label="This week" value={stats.weeklyCompleted} />
          <StatPill
            label="Volume"
            value={privacy.showVolume ? formatCompactNumber(stats.totalVolume) : 'Hidden'}
          />
        </div>
      </div>
    </PosterShell>
  );
}

function WeeklyRecapCard({
  session,
  exercises,
  profile,
  sessions,
  photoUrl,
  privacy,
}: Required<Pick<ShareCardProps, 'session' | 'exercises'>> &
  Pick<ShareCardProps, 'profile' | 'sessions' | 'photoUrl'> & {
    privacy: ShareCardPrivacy;
  }) {
  const stats = getShareStats(session, exercises, sessions);
  const maxBar = Math.max(...stats.weeklyBars, 1);
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <PosterShell>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,99,51,0.24),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(0,240,128,0.2),transparent_30%)]" />

      <div className="relative z-10 flex h-full flex-col p-6">
        <BrandLine profile={profile} privacy={privacy} />

        <div className="mt-7 grid grid-cols-[1fr_116px] gap-4">
          <div>
            <p className="text-[13px] font-black uppercase tracking-[0.24em] text-[#00f080]">
              Weekly recap
            </p>
            <h1 className="mt-3 text-[46px] font-black leading-[0.92] tracking-[-0.08em]">
              {stats.weeklyCompleted} workouts
            </h1>
            <p className="mt-4 text-[16px] font-bold leading-snug text-[#b7beca]">
              {formatDuration(stats.weeklyTotalMinutes)} total training time
            </p>
          </div>
          <PhotoSurface
            photoUrl={photoUrl}
            enabled={privacy.showPhoto}
            className="flex h-[150px] items-center justify-center rounded-[24px] border border-white/10"
          >
            {!photoUrl || !privacy.showPhoto ? (
              <ShieldCheck className="relative z-10 size-12 text-white" strokeWidth={2.4} />
            ) : null}
          </PhotoSurface>
        </div>

        <div className="mt-8 rounded-[24px] border border-[#2a2a2a] bg-[#151515] p-5">
          <div className="flex h-[154px] items-end justify-between gap-2">
            {stats.weeklyBars.map((bar, index) => (
              <div key={`${days[index]}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-[10px] bg-[#ff6333]"
                  style={{ height: `${Math.max((bar / maxBar) * 122, bar ? 24 : 8)}px` }}
                />
                <span className="text-[12px] font-black text-[#aeb4bf]">{days[index]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <StatPill
            label="Volume"
            value={privacy.showVolume ? formatCompactNumber(stats.weeklyTotalVolume) : 'Hidden'}
          />
          <StatPill label="Streak" value={`${stats.currentStreak || 1}w`} />
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#aeb4bf]">
            <CalendarDays className="size-4 text-[#ff6333]" />
            Week of {stats.date}
          </div>
          <div className="flex items-center gap-2 text-[13px] font-black text-[#00f080]">
            <Sparkles className="size-4" />
            Goal energy
          </div>
        </div>
      </div>
    </PosterShell>
  );
}

export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  (
    {
      session,
      exercises,
      profile,
      sessions,
      template = 'workout-complete',
      photoUrl,
      privacy = defaultPrivacy,
    },
    ref
  ) => {
    const mergedPrivacy = { ...defaultPrivacy, ...privacy };

    return (
      <div ref={ref} className="inline-block bg-transparent">
        {template === 'streak-milestone' ? (
          <StreakMilestoneCard
            session={session}
            exercises={exercises}
            profile={profile}
            sessions={sessions}
            photoUrl={photoUrl}
            privacy={mergedPrivacy}
          />
        ) : null}
        {template === 'weekly-recap' ? (
          <WeeklyRecapCard
            session={session}
            exercises={exercises}
            profile={profile}
            sessions={sessions}
            photoUrl={photoUrl}
            privacy={mergedPrivacy}
          />
        ) : null}
        {template === 'workout-complete' ? (
          <WorkoutCompleteCard
            session={session}
            exercises={exercises}
            profile={profile}
            sessions={sessions}
            photoUrl={photoUrl}
            privacy={mergedPrivacy}
          />
        ) : null}
      </div>
    );
  }
);

ShareCard.displayName = 'ShareCard';
