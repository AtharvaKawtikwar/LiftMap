'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  ChevronRight,
  Flame,
  Trophy,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react';

import {
  ErrorScreen,
  LoadingScreen,
  MenuCard,
  PhoneShell,
} from '@/components/gymstreak/ui';
import {
  calculateCurrentStreak,
  countWorkoutsThisWeek,
} from '@/lib/streak-calculations';
import { createClient } from '@/lib/supabase/client';
import { Profile } from '@/types/database';
import { WorkoutSession } from '@/types/workout';

function firstName(name: string) {
  return name.trim().split(' ')[0] || 'there';
}

function squadRank(streak: number) {
  if (streak >= 14) return 1;
  if (streak >= 7) return 3;
  if (streak >= 3) return 5;
  return 7;
}

function MiniStat({
  icon: Icon,
  value,
  label,
  tone = 'orange',
}: {
  icon: typeof CalendarDays;
  value: string;
  label: string;
  tone?: 'orange' | 'green';
}) {
  return (
    <div className="rounded-[14px] border border-[#2a2a2a] bg-[#191919] p-5">
      <div
        className={`mb-5 flex size-10 items-center justify-center rounded-[12px] ${
          tone === 'green' ? 'bg-[#002a17] text-[#00f080]' : 'bg-[#2a140e] text-[#ff6333]'
        }`}
      >
        <Icon className="size-6" strokeWidth={2.4} />
      </div>
      <div className="text-[30px] font-black leading-none tracking-[-0.06em]">{value}</div>
      <p className="mt-3 text-[15px] font-medium text-[#b7beca]">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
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

        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (profileError) {
          router.push('/onboarding');
          return;
        }

        const { data: sessionsData, error: sessionsError } = await supabase
          .from('workout_sessions')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'completed')
          .order('started_at', { ascending: false });

        if (sessionsError) {
          setError('Failed to load workout data');
          return;
        }

        setProfile(profileData);
        setSessions(sessionsData || []);
      } catch {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const metrics = useMemo(() => {
    const currentStreak = calculateCurrentStreak(sessions);
    const weeklyCompleted = countWorkoutsThisWeek(sessions);
    const bestStreak = Math.max(currentStreak, sessions.length);

    return {
      currentStreak,
      bestStreak,
      weeklyCompleted,
      rank: squadRank(currentStreak),
    };
  }, [sessions]);

  if (loading) return <LoadingScreen label="Loading home" />;
  if (error) return <ErrorScreen message={error} />;
  if (!profile) return <LoadingScreen label="Setting up" />;

  return (
    <PhoneShell activeTab="home" className="px-6 pt-9">
      <header className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-[27px] font-black leading-none tracking-[-0.06em]">
            Hey {firstName(profile.full_name)} <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-3 text-[18px] text-[#b7beca]">Let&apos;s crush today</p>
        </div>
        <Link
          href="/profile"
          className="flex size-[54px] items-center justify-center rounded-full bg-linear-to-br from-[#ff9b3f] via-[#d3ce63] to-[#73ea7d] text-white"
        >
          <UserRound className="size-7" strokeWidth={2.4} />
        </Link>
      </header>

      <section className="rounded-[24px] bg-linear-to-br from-[#ff9140] via-[#bbb65f] to-[#3eea71] p-7 text-white">
        <div className="flex items-center gap-5">
          <Flame className="size-10" strokeWidth={2.5} />
          <div className="text-[68px] font-black leading-none tracking-[-0.08em]">
            {metrics.currentStreak}
          </div>
        </div>
        <h2 className="mt-7 text-[21px] font-bold">Day Streak</h2>
        <p className="mt-2 text-[16px] text-white/90">
          Best: {metrics.bestStreak} days • Keep it going!
        </p>
      </section>

      <section className="mt-9 grid grid-cols-2 gap-[18px]">
        <MiniStat
          icon={CalendarDays}
          value={`${metrics.weeklyCompleted}/${profile.weekly_goal}`}
          label="This week"
        />
        <MiniStat icon={Trophy} value={`#${metrics.rank}`} label="In your squad" tone="green" />
      </section>

      <Link
        href="/workout/start"
        className="mt-9 flex h-[84px] items-center justify-center rounded-[16px] bg-[#ff6333] text-[20px] font-black text-white shadow-[0_18px_36px_rgba(255,99,51,0.18)] transition hover:bg-[#ff7448]"
      >
        Check In at Gym
      </Link>

      <section className="mt-7 space-y-3">
        <MenuCard
          icon={Users}
          title="Squad Feed"
          description="See what your friends are up to"
          href="/squad"
        />
        <MenuCard
          icon={Trophy}
          title="Leaderboard"
          description="Compete with your crew"
          href="/squad"
        />
        <MenuCard
          icon={TrendingUp}
          title="Analytics"
          description="Track your progress"
          href="/history"
        />
      </section>

      <div className="mt-7 rounded-[14px] border border-[#2a2a2a] bg-[#191919] p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[15px] text-[#b7beca]">Next suggested session</p>
            <h3 className="mt-1 text-[20px] font-black capitalize tracking-[-0.04em]">
              {sessions[0]?.workout_type.replace('_', ' ') || 'Push day'}
            </h3>
          </div>
          <ChevronRight className="size-6 text-[#a6a6a6]" />
        </div>
      </div>
    </PhoneShell>
  );
}
