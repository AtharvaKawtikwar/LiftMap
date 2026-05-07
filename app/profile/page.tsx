'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Bell,
  CircleHelp,
  LogOut,
  Settings,
  Target,
  Trophy,
  Users,
  Flame,
} from 'lucide-react';

import {
  ErrorScreen,
  gymInputClass,
  gymSelectClass,
  LoadingScreen,
  MenuCard,
  PhoneShell,
  PrimaryAction,
} from '@/components/gymstreak/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  calculateCurrentStreak,
} from '@/lib/streak-calculations';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { Profile } from '@/types/database';
import { FitnessGoal, WorkoutSession } from '@/types/workout';

const profileSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  gym_name: z.string().min(1, 'Gym name is required'),
  monthly_fee: z.number().min(0, 'Monthly fee cannot be negative'),
  weekly_goal: z.number().min(1, 'Weekly goal must be at least 1'),
  fitness_goal: z.enum([
    'build_muscle',
    'lose_fat',
    'stay_consistent',
    'improve_strength',
    'general_fitness',
  ]),
});

type ProfileForm = z.infer<typeof profileSchema>;

const fitnessGoals: { value: FitnessGoal; label: string }[] = [
  { value: 'build_muscle', label: 'Gain Muscle' },
  { value: 'lose_fat', label: 'Lose Weight' },
  { value: 'stay_consistent', label: 'Stay Consistent' },
  { value: 'improve_strength', label: 'Build Strength' },
  { value: 'general_fitness', label: 'Stay Healthy' },
];

const goalLabels: Record<FitnessGoal, string> = {
  build_muscle: 'Gain Muscle',
  lose_fat: 'Lose Weight',
  stay_consistent: 'Stay Consistent',
  improve_strength: 'Build Strength',
  general_fitness: 'Stay Healthy',
};

function getInitial(name?: string) {
  return name?.trim()[0]?.toUpperCase() || 'A';
}

function getHandle(name: string) {
  return `@${name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 14) || 'liftmap'}`;
}

function memberSince(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function ProfileStat({
  icon: Icon,
  value,
  label,
  tone = 'orange',
}: {
  icon: typeof Flame;
  value: string | number;
  label: string;
  tone?: 'orange' | 'green';
}) {
  return (
    <div className="rounded-[14px] border border-[#2a2a2a] bg-[#191919] p-5 text-center">
      <div
        className={cn(
          'mx-auto mb-4 flex size-11 items-center justify-center rounded-[13px]',
          tone === 'green' ? 'bg-[#002a17] text-[#00f080]' : 'bg-[#2a140e] text-[#ff6333]'
        )}
      >
        <Icon className="size-6" strokeWidth={2.4} />
      </div>
      <div className="text-[28px] font-black leading-none tracking-[-0.06em]">{value}</div>
      <p className="mt-3 text-[13px] text-[#b7beca]">{label}</p>
    </div>
  );
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="mt-2 text-sm font-bold text-[#ff7b65]">{message}</p>;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: '',
      gym_name: '',
      monthly_fee: 0,
      weekly_goal: 3,
      fitness_goal: 'stay_consistent',
    },
  });

  const selectedGoal = useWatch({ control, name: 'fitness_goal' });

  useEffect(() => {
    const fetchProfile = async () => {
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
          setError('Failed to load profile');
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

        setProfile(profileData);
        setSessions(sessionsData || []);
        reset({
          full_name: profileData.full_name,
          gym_name: profileData.gym_name,
          monthly_fee: profileData.monthly_fee,
          weekly_goal: profileData.weekly_goal,
          fitness_goal: profileData.fitness_goal,
        });
      } catch {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router, reset]);

  const metrics = useMemo(() => {
    const currentStreak = calculateCurrentStreak(sessions);
    return {
      currentStreak,
      workouts: sessions.length,
      squad: Math.max(1, Math.min(9, Math.ceil((sessions.length + currentStreak) / 5))),
    };
  }, [sessions]);

  const onSubmit = async (data: ProfileForm) => {
    if (!profile) return;

    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const updatedAt = new Date().toISOString();
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: data.full_name,
          gym_name: data.gym_name,
          monthly_fee: data.monthly_fee,
          weekly_goal: data.weekly_goal,
          fitness_goal: data.fitness_goal,
          updated_at: updatedAt,
        })
        .eq('id', profile.id)
        .eq('user_id', profile.user_id);

      if (error) {
        setError(error.message);
        return;
      }

      setProfile((prev) => (prev ? { ...prev, ...data, updated_at: updatedAt } : null));
      reset(data);
    } catch {
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push('/auth/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  if (loading) return <LoadingScreen label="Loading profile" />;
  if (error && !profile) return <ErrorScreen message={error} />;
  if (!profile) return null;

  return (
    <PhoneShell activeTab="profile" className="px-5 pt-10">
      <header className="mb-9 flex items-start justify-between">
        <h1 className="text-[31px] font-black leading-none tracking-[-0.06em]">Profile</h1>
        <button
          type="button"
          aria-label="Settings"
          className="flex size-12 items-center justify-center rounded-full bg-[#2a2a2a] text-white"
        >
          <Settings className="size-6" strokeWidth={2.4} />
        </button>
      </header>

      <section className="text-center">
        <div className="mx-auto flex size-[108px] items-center justify-center rounded-full bg-linear-to-br from-[#ff9b3f] via-[#d3ce63] to-[#73ea7d] text-[34px] font-black text-white">
          {getInitial(profile.full_name)}
        </div>
        <h2 className="mt-6 text-[27px] font-black leading-none tracking-[-0.06em]">
          {profile.full_name}
        </h2>
        <p className="mt-3 text-[16px] text-[#b7beca]">
          {getHandle(profile.full_name)} • Member since {memberSince(profile.created_at)}
        </p>
      </section>

      <section className="mt-10 grid grid-cols-3 gap-[14px]">
        <ProfileStat icon={Flame} value={metrics.currentStreak} label="Day Streak" />
        <ProfileStat icon={Trophy} value={metrics.workouts} label="Workouts" tone="green" />
        <ProfileStat icon={Users} value={metrics.squad} label="Squad" />
      </section>

      <section className="mt-9 rounded-[16px] border border-[#8a431f] bg-linear-to-br from-[#422013] via-[#353217] to-[#063c22] p-6">
        <div className="mb-5 flex items-center gap-4">
          <Target className="size-7 text-[#ff6333]" strokeWidth={2.5} />
          <h3 className="text-[21px] font-black tracking-[-0.04em]">Current Goals</h3>
        </div>
        <div className="space-y-3 text-[16px]">
          <p className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-[#ff6333]" />
            {goalLabels[profile.fitness_goal]}
          </p>
          <p className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-[#00f080]" />
            {profile.gym_name}
          </p>
        </div>
        <div className="mt-5 border-t border-[#8a6a36] pt-5 text-[16px] text-[#b7beca]">
          Weekly target: <span className="font-black text-white">{profile.weekly_goal} days/week</span>
        </div>
      </section>

      <section className="mt-7 space-y-3">
        <MenuCard icon={Trophy} title="Achievements" href="/history" />
        <MenuCard icon={Bell} title="Notifications" href="/squad" />
        <MenuCard icon={Settings} title="Settings" href="#profile-settings" />
        <MenuCard icon={CircleHelp} title="Help & Support" href="/" />
        <MenuCard icon={LogOut} title="Log Out" danger onClick={handleLogout} />
      </section>

      <form
        id="profile-settings"
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5"
      >
        <h3 className="mb-5 text-[21px] font-black tracking-[-0.04em]">Edit Profile</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="full_name" className="mb-2 block text-sm font-black text-[#b7beca]">
              Full Name
            </Label>
            <Input id="full_name" {...register('full_name')} className={gymInputClass} />
            <ErrorText message={errors.full_name?.message} />
          </div>

          <div>
            <Label htmlFor="gym_name" className="mb-2 block text-sm font-black text-[#b7beca]">
              Gym Name
            </Label>
            <Input id="gym_name" {...register('gym_name')} className={gymInputClass} />
            <ErrorText message={errors.gym_name?.message} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="monthly_fee" className="mb-2 block text-sm font-black text-[#b7beca]">
                Fee
              </Label>
              <Input
                id="monthly_fee"
                type="number"
                {...register('monthly_fee', { valueAsNumber: true })}
                className={gymInputClass}
              />
              <ErrorText message={errors.monthly_fee?.message} />
            </div>
            <div>
              <Label htmlFor="weekly_goal" className="mb-2 block text-sm font-black text-[#b7beca]">
                Weekly
              </Label>
              <Input
                id="weekly_goal"
                type="number"
                {...register('weekly_goal', { valueAsNumber: true })}
                className={gymInputClass}
              />
              <ErrorText message={errors.weekly_goal?.message} />
            </div>
          </div>

          <div>
            <Label htmlFor="fitness_goal" className="mb-2 block text-sm font-black text-[#b7beca]">
              Fitness Goal
            </Label>
            <Select
              value={selectedGoal}
              onValueChange={(value) =>
                setValue('fitness_goal', value as FitnessGoal, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger id="fitness_goal" className={gymSelectClass}>
                <SelectValue placeholder="Select your fitness goal" />
              </SelectTrigger>
              <SelectContent className="border border-[#2d2d2d] bg-[#191919] text-white">
                {fitnessGoals.map((goal) => (
                  <SelectItem key={goal.value} value={goal.value}>
                    {goal.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ErrorText message={errors.fitness_goal?.message} />
          </div>
        </div>

        {error ? (
          <p className="mt-4 rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
            {error}
          </p>
        ) : null}

        <PrimaryAction type="submit" disabled={saving || !isDirty} className="mt-5">
          {saving ? 'Saving...' : 'Save Changes'}
        </PrimaryAction>
      </form>
    </PhoneShell>
  );
}
