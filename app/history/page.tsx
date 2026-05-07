'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  Clock3,
  Flame,
  ListFilter,
  TrendingUp,
  Trophy,
} from 'lucide-react';

import {
  ErrorScreen,
  LoadingScreen,
  PhoneShell,
  StatTile,
} from '@/components/gymstreak/ui';
import {
  calculateCurrentStreak,
  countWorkoutsThisMonth,
} from '@/lib/streak-calculations';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { WorkoutSession } from '@/types/workout';

const workoutTypes = [
  { value: 'all', label: 'All' },
  { value: 'push', label: 'Push' },
  { value: 'pull', label: 'Pull' },
  { value: 'legs', label: 'Legs' },
  { value: 'full_body', label: 'Full' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'custom', label: 'Custom' },
];

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) return `${hours}h${mins ? ` ${mins}m` : ''}`;
  return `${mins}m`;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function startOfWeek(date: Date) {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = copy.getDate() - day + (day === 0 ? -6 : 1);
  copy.setDate(diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function InsightCard({
  label,
  value,
  icon: Icon,
  tone = 'orange',
}: {
  label: string;
  value: string;
  icon: typeof CalendarDays;
  tone?: 'orange' | 'green';
}) {
  return (
    <div className="flex items-center justify-between rounded-[14px] border border-[#2a2a2a] bg-[#191919] p-5">
      <div>
        <p className="text-[16px] text-[#b7beca]">{label}</p>
        <h3 className="mt-2 text-[20px] font-black tracking-[-0.04em]">{value}</h3>
      </div>
      <div
        className={cn(
          'flex size-[54px] items-center justify-center rounded-[16px]',
          tone === 'green' ? 'bg-[#002a17] text-[#00f080]' : 'bg-[#2a140e] text-[#ff6333]'
        )}
      >
        <Icon className="size-7" strokeWidth={2.4} />
      </div>
    </div>
  );
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const router = useRouter();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          router.push('/auth/login');
          return;
        }

        const { data: sessionsData, error: sessionsError } = await supabase
          .from('workout_sessions')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'completed')
          .order('started_at', { ascending: false });

        if (sessionsError) {
          setError('Failed to load workout history');
          return;
        }

        setSessions(sessionsData || []);
      } catch {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [router]);

  const stats = useMemo(() => {
    const now = new Date();
    const weekStart = startOfWeek(now);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    const weeklyCounts = Array.from({ length: 7 }, (_, index) => {
      const dayStart = new Date(weekStart);
      dayStart.setDate(weekStart.getDate() + index);
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayStart.getDate() + 1);

      return sessions.filter((session) => {
        const started = new Date(session.started_at);
        return started >= dayStart && started < dayEnd;
      }).length;
    });

    const thisWeek = weeklyCounts.reduce((sum, count) => sum + count, 0);
    const totalMinutes = sessions.reduce((sum, session) => sum + (session.duration_minutes || 0), 0);
    const currentStreak = calculateCurrentStreak(sessions);
    const bestStreak = Math.max(currentStreak, sessions.length);
    const monthlyWorkouts = countWorkoutsThisMonth(sessions);
    const mostActiveDayIndex = weeklyCounts.indexOf(Math.max(...weeklyCounts));
    const mostActiveDay = mostActiveDayIndex >= 0 ? weekdays[mostActiveDayIndex] : 'Tuesday';
    const avgMinutes = sessions.length ? Math.round(totalMinutes / sessions.length) : 0;
    const consistency = Math.min(Math.round((monthlyWorkouts / 12) * 100), 100);

    return {
      weeklyCounts,
      thisWeek,
      totalMinutes,
      currentStreak,
      bestStreak,
      mostActiveDay,
      avgMinutes,
      consistency,
    };
  }, [sessions]);

  const filteredSessions =
    activeTab === 'all' ? sessions : sessions.filter((session) => session.workout_type === activeTab);

  if (loading) return <LoadingScreen label="Loading stats" />;
  if (error) return <ErrorScreen message={error} />;

  return (
    <PhoneShell activeTab="stats" className="px-6 pt-10">
      <h1 className="mb-7 text-[31px] font-black leading-none tracking-[-0.06em]">Your Stats</h1>

      <section className="grid grid-cols-2 gap-[18px]">
        <StatTile icon={Flame} value={stats.currentStreak} label="Current Streak" gradient />
        <StatTile icon={Trophy} value={stats.bestStreak} label="Best Streak" tone="green" />
        <StatTile icon={CalendarDays} value={sessions.length} label="Total Workouts" />
        <StatTile icon={Clock3} value={`${Math.round(stats.totalMinutes / 60)}h`} label="Total Time" tone="green" />
      </section>

      <section className="mt-8 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
        <h2 className="text-[22px] font-black tracking-[-0.04em]">This Week</h2>
        <div className="mt-7 flex h-[178px] items-end justify-between border-b border-l border-[#777] pl-3">
          {stats.weeklyCounts.map((count, index) => (
            <div key={weekdays[index]} className="flex h-full w-8 flex-col justify-end gap-2">
              <div
                className="w-7 rounded-t-[9px] bg-[#ff6333]"
                style={{ height: `${Math.max(count * 60, count ? 28 : 0)}px` }}
              />
              <span className="translate-y-7 text-center text-[13px] text-[#b7beca]">{weekdays[index]}</span>
            </div>
          ))}
        </div>
        <p className="mt-13 text-[16px] text-[#b7beca]">
          {stats.thisWeek} workouts completed{' '}
          <span className="font-black text-[#00f080]">+25% from last week</span>
        </p>
      </section>

      <section className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
        <h2 className="text-[22px] font-black tracking-[-0.04em]">Streak Trend</h2>
        <svg className="mt-5 h-[150px] w-full overflow-visible" viewBox="0 0 320 150" role="img" aria-label="Streak trend">
          <line x1="30" y1="10" x2="30" y2="125" stroke="#777" />
          <line x1="30" y1="125" x2="300" y2="125" stroke="#777" />
          <polyline
            points={`30,${105 - stats.currentStreak * 2} 110,${98 - stats.currentStreak * 2} 210,${90 - stats.currentStreak * 2} 300,${98 - stats.currentStreak * 2}`}
            fill="none"
            stroke="#00f080"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[30, 110, 210, 300].map((x, index) => (
            <circle
              key={x}
              cx={x}
              cy={[105, 98, 90, 98][index] - stats.currentStreak * 2}
              r="7"
              fill="#00f080"
            />
          ))}
          {['W1', 'W2', 'W3', 'W4'].map((label, index) => (
            <text key={label} x={[22, 102, 202, 292][index]} y="146" fill="#b7beca" fontSize="14">
              {label}
            </text>
          ))}
        </svg>
      </section>

      <section className="mt-7 space-y-[14px]">
        <InsightCard label="Most Active Day" value={stats.mostActiveDay} icon={CalendarDays} />
        <InsightCard label="Avg Workout" value={`${stats.avgMinutes || 0} minutes`} icon={Clock3} tone="green" />
        <InsightCard label="Consistency" value={`${stats.consistency}% this month`} icon={TrendingUp} />
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[22px] font-black tracking-[-0.04em]">Workout History</h2>
          <ListFilter className="size-5 text-[#b7beca]" />
        </div>

        <div className="-mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1">
          {workoutTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => setActiveTab(type.value)}
              className={cn(
                'h-10 shrink-0 rounded-full px-4 text-sm font-black',
                activeTab === type.value ? 'bg-[#ff6333] text-white' : 'bg-[#191919] text-[#b7beca]'
              )}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredSessions.length === 0 ? (
            <div className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6 text-center text-[#b7beca]">
              No workouts found yet.
            </div>
          ) : (
            filteredSessions.map((session) => (
              <button
                key={session.id}
                type="button"
                onClick={() => router.push(`/workout/${session.id}/recap`)}
                className="w-full rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5 text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[18px] font-black capitalize tracking-[-0.03em]">
                      {session.workout_type.replace('_', ' ')}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#b7beca]">{formatDate(session.started_at)}</p>
                  </div>
                  <span className="rounded-full bg-[#2a140e] px-3 py-1 text-sm font-black text-[#ff6333]">
                    {session.duration_minutes ? formatDuration(session.duration_minutes) : 'N/A'}
                  </span>
                </div>
                <p className="mt-4 text-[15px] text-[#b7beca]">
                  {(session.total_volume || 0).toLocaleString()} kg • {session.total_sets || 0} sets
                </p>
              </button>
            ))
          )}
        </div>
      </section>
    </PhoneShell>
  );
}
