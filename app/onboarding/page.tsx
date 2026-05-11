'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';
import { useAuth } from '@/contexts/AuthContext';
import type { FitnessGoal } from '@/lib/liftmap/types';

const totalSteps = 4;
const goals: { id: FitnessGoal; label: string; emoji: string }[] = [
  { id: 'improve_strength', label: 'Build Strength', emoji: '💪' },
  { id: 'build_muscle', label: 'Gain Muscle', emoji: '🔥' },
  { id: 'lose_fat', label: 'Lose Weight', emoji: '⚡' },
  { id: 'stay_consistent', label: 'Stay Active', emoji: '✨' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { loading, session, profile, isDemoMode, upsertProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [gymName, setGymName] = useState(profile?.gym_name ?? '');
  const [monthlyFee, setMonthlyFee] = useState(profile?.monthly_fee ? String(profile.monthly_fee) : '');
  const [weeklyGoal, setWeeklyGoal] = useState(profile?.weekly_goal ?? 4);
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(profile?.fitness_goal ?? 'stay_consistent');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }
    if (profile?.gym_name && profile?.weekly_goal && profile?.fitness_goal) {
      router.replace('/dashboard');
    }
  }, [isDemoMode, loading, profile, router, session]);

  async function handleSubmit() {
    setSaving(true);
    try {
      await upsertProfile({
        gym_name: gymName.trim() || null,
        monthly_fee: monthlyFee ? Number(monthlyFee) : null,
        weekly_goal: weeklyGoal,
        fitness_goal: fitnessGoal,
      });
      router.replace('/dashboard');
    } catch (error) {
      window.alert(`Could not save onboarding: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setSaving(false);
    }
  }

  function handleNext() {
    if (step < totalSteps) {
      setStep((value) => value + 1);
      return;
    }

    void handleSubmit();
  }

  if (loading) {
    return <CenteredLoader label="Loading onboarding" />;
  }

  return (
    <PhoneShell>
      <ScreenContainer>
        <div className="space-y-[10px]">
          {step > 1 ? (
            <button className="inline-flex self-start py-1 text-[#888888]" onClick={() => setStep((value) => Math.max(1, value - 1))} type="button">
              <ChevronLeft size={24} />
            </button>
          ) : (
            <div className="h-8" />
          )}
          <div className="h-2 overflow-hidden rounded-full bg-[#262626]">
            <div className="h-full rounded-full bg-[#ff6b35]" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
          <div className="text-[13px] text-[#888888]">
            Step {step} of {totalSteps}
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-7">
            <ScreenCopy subtitle="We'll help you track your gym membership value." title="Where do you train?" />
            <Field label="Gym Name" onChange={setGymName} placeholder="e.g., Cult Fit, Gold's Gym" value={gymName} />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-7">
            <ScreenCopy subtitle="We'll calculate cost per workout." title="How much do you pay?" />
            <Field label="Monthly Membership Fee" onChange={setMonthlyFee} placeholder="2000" value={monthlyFee} />
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-7">
            <ScreenCopy subtitle="How many times per week do you want to train?" title="Weekly workout goal" />
            <div className="grid grid-cols-4 gap-[10px]">
              {[2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  className={`aspect-square rounded-xl border ${
                    weeklyGoal === num ? 'border-[#ff6b35] bg-[rgba(255,107,53,0.10)]' : 'border-[#262626] bg-[#141414]'
                  } text-[28px] font-bold text-white`}
                  onClick={() => setWeeklyGoal(num)}
                  type="button"
                >
                  {num}x
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-7">
            <ScreenCopy subtitle="This helps us personalize your experience." title="What's your goal?" />
            <div className="space-y-[10px]">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  className={`flex w-full items-center gap-[14px] rounded-xl border p-5 text-left ${
                    fitnessGoal === goal.id ? 'border-[#ff6b35] bg-[rgba(255,107,53,0.10)]' : 'border-[#262626] bg-[#141414]'
                  }`}
                  onClick={() => setFitnessGoal(goal.id)}
                  type="button"
                >
                  <span className="text-[28px] leading-[34px]">{goal.emoji}</span>
                  <span className={`text-[18px] font-bold ${fitnessGoal === goal.id ? 'text-[#ff6b35]' : 'text-white'}`}>{goal.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <AppButton loading={saving} onClick={handleNext} title={step === totalSteps ? 'Get Started' : 'Continue'} />
      </ScreenContainer>
    </PhoneShell>
  );
}

function ScreenCopy({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h1 className="text-[28px] font-bold tracking-[-0.04em] text-white">{title}</h1>
      <p className="mt-[7px] text-[15px] leading-[22px] text-[#888888]">{subtitle}</p>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="px-1 text-[15px] font-bold text-white">{label}</span>
      <input
        className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none"
        inputMode="numeric"
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
    </label>
  );
}
