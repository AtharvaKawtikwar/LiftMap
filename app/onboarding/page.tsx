'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Building2,
  CalendarDays,
  CircleDollarSign,
  Heart,
  Target,
  TrendingUp,
  UserRound,
  Zap,
} from 'lucide-react';

import {
  gymInputClass,
  PhoneShell,
  PrimaryAction,
} from '@/components/gymstreak/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import { FitnessGoal } from '@/types/workout';
import { cn } from '@/lib/utils';

const onboardingSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  gym_name: z.string().min(1, 'Gym name is required'),
  monthly_fee: z.number().min(0, 'Monthly fee must be positive'),
  weekly_goal: z.number().min(1, 'Weekly goal must be at least 1'),
  fitness_goal: z.enum([
    'build_muscle',
    'lose_fat',
    'stay_consistent',
    'improve_strength',
    'general_fitness',
  ]),
});

type OnboardingForm = z.infer<typeof onboardingSchema>;

const goals: { value: FitnessGoal; label: string; icon: typeof Zap }[] = [
  { value: 'improve_strength', label: 'Build Strength', icon: Zap },
  { value: 'build_muscle', label: 'Gain Muscle', icon: TrendingUp },
  { value: 'lose_fat', label: 'Lose Weight', icon: Target },
  { value: 'general_fitness', label: 'Stay Healthy', icon: Heart },
];

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="mt-2 text-sm font-bold text-[#ff7b65]">{message}</p>;
}

export default function OnboardingPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    control,
    formState: { errors },
  } = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      full_name: '',
      gym_name: '',
      monthly_fee: 0,
      weekly_goal: 3,
      fitness_goal: 'improve_strength',
    },
  });

  const selectedGoal = useWatch({ control, name: 'fitness_goal' });
  const weeklyGoal = useWatch({ control, name: 'weekly_goal' });

  const continueToCommitment = async () => {
    const valid = await trigger(['full_name', 'gym_name', 'monthly_fee', 'fitness_goal']);
    if (valid) setStep(2);
  };

  const onSubmit = async (data: OnboardingForm) => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError('User not authenticated');
        return;
      }

      const { error } = await supabase.from('profiles').upsert({
        user_id: user.id,
        full_name: data.full_name,
        gym_name: data.gym_name,
        monthly_fee: data.monthly_fee,
        weekly_goal: data.weekly_goal,
        fitness_goal: data.fitness_goal,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push('/dashboard');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PhoneShell showNav={false} className="flex px-3 pb-8 pt-9">
      <form onSubmit={handleSubmit(onSubmit)} className="flex min-h-[calc(100vh-68px)] w-full flex-col">
        <div className="mb-9 flex items-center gap-3">
          <div className="h-1 w-9 rounded-full bg-[#ff6333]" />
          <div className={cn('h-1 w-9 rounded-full', step === 2 ? 'bg-[#ff6333]' : 'bg-[#3a3a3a]')} />
          <span className="text-[16px] text-[#b7beca]">Step {step} of 2</span>
        </div>

        {step === 1 ? (
          <>
            <section>
              <h1 className="text-[33px] font-black leading-tight tracking-[-0.06em]">
                What&apos;s your goal?
              </h1>
              <p className="mt-2 text-[18px] leading-[1.45] text-[#b7beca]">
                Choose your focus and personalize your experience
              </p>
            </section>

            <section className="mt-9 grid grid-cols-2 gap-[18px]">
              {goals.map(({ value, label, icon: Icon }) => {
                const selected = selectedGoal === value;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setValue('fitness_goal', value, { shouldDirty: true, shouldValidate: true })}
                    className={cn(
                      'flex h-[156px] flex-col items-start justify-between rounded-[18px] border bg-[#1a1a1a] p-7 text-left transition',
                      selected ? 'border-[#ff6333] shadow-[0_0_0_1px_#ff6333]' : 'border-[#2d2d2d]'
                    )}
                  >
                    <span className="flex size-[54px] items-center justify-center rounded-[15px] bg-[#2a2a2a] text-white">
                      <Icon className="size-7" strokeWidth={2.4} />
                    </span>
                    <span className="text-[18px] font-black tracking-[-0.03em]">{label}</span>
                  </button>
                );
              })}
            </section>

            <section className="mt-7 rounded-[18px] border border-[#2d2d2d] bg-[#1a1a1a] p-5">
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="full_name" className="mb-2 flex items-center gap-2 text-sm font-black text-[#b7beca]">
                    <UserRound className="size-4 text-[#ff6333]" />
                    Full Name
                  </Label>
                  <Input id="full_name" {...register('full_name')} className={gymInputClass} placeholder="Alex Johnson" />
                  <ErrorText message={errors.full_name?.message} />
                </div>

                <div>
                  <Label htmlFor="gym_name" className="mb-2 flex items-center gap-2 text-sm font-black text-[#b7beca]">
                    <Building2 className="size-4 text-[#00f080]" />
                    Gym Name
                  </Label>
                  <Input id="gym_name" {...register('gym_name')} className={gymInputClass} placeholder="Downtown Fitness" />
                  <ErrorText message={errors.gym_name?.message} />
                </div>

                <div>
                  <Label htmlFor="monthly_fee" className="mb-2 flex items-center gap-2 text-sm font-black text-[#b7beca]">
                    <CircleDollarSign className="size-4 text-[#ff6333]" />
                    Monthly Fee
                  </Label>
                  <Input
                    id="monthly_fee"
                    type="number"
                    {...register('monthly_fee', { valueAsNumber: true })}
                    className={gymInputClass}
                    placeholder="49"
                  />
                  <ErrorText message={errors.monthly_fee?.message} />
                </div>
              </div>
            </section>

            <div className="mt-auto pt-8">
              <PrimaryAction type="button" onClick={continueToCommitment}>
                Continue
              </PrimaryAction>
            </div>
          </>
        ) : (
          <>
            <section>
              <h1 className="text-[33px] font-black leading-tight tracking-[-0.06em]">
                Weekly commitment
              </h1>
              <p className="mt-2 text-[18px] leading-[1.45] text-[#b7beca]">
                How many days per week can you commit to the gym?
              </p>
            </section>

            <section className="mt-9 rounded-[26px] border border-[#8a431f] bg-linear-to-br from-[#422013] via-[#353217] to-[#063c22] p-9 text-center">
              <CalendarDays className="mx-auto size-16 text-[#ff6333]" strokeWidth={2.5} />
              <div className="mt-7 text-[68px] font-black leading-none tracking-[-0.08em] text-[#ff6333]">
                {weeklyGoal}
              </div>
              <p className="mt-3 text-[21px] text-[#b7beca]">days per week</p>
            </section>

            <section className="mt-9 grid grid-cols-4 gap-[14px]">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => {
                const selected = weeklyGoal === day;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setValue('weekly_goal', day, { shouldDirty: true, shouldValidate: true })}
                    className={cn(
                      'h-16 rounded-[14px] border text-[17px] font-black transition',
                      selected
                        ? 'border-[#ff6333] bg-[#ff6333] text-white'
                        : 'border-[#2d2d2d] bg-[#1a1a1a] text-white'
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </section>
            <ErrorText message={errors.weekly_goal?.message} />

            <section className="mt-9 rounded-[18px] border border-[#008a50] bg-[#002a17] px-5 py-4 text-center text-[16px] leading-snug">
              <span className="font-black text-[#00f080]">Pro tip:</span> Start conservative. You can always
              increase later!
            </section>

            {error ? (
              <p className="mt-5 rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
                {error}
              </p>
            ) : null}

            <div className="mt-auto pt-8">
              <PrimaryAction type="submit" disabled={loading}>
                {loading ? 'Starting...' : 'Start My Journey'}
              </PrimaryAction>
            </div>
          </>
        )}
      </form>
    </PhoneShell>
  );
}
