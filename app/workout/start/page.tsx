'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bike,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  Zap,
} from 'lucide-react';

import { PhoneShell, PrimaryAction } from '@/components/gymstreak/ui';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { WorkoutType } from '@/types/workout';

const workoutTypes: { value: WorkoutType; label: string; description: string; icon: typeof Dumbbell }[] = [
  { value: 'push', label: 'Push Day', description: 'Chest, shoulders, triceps', icon: Flame },
  { value: 'pull', label: 'Pull Day', description: 'Back and biceps', icon: Dumbbell },
  { value: 'legs', label: 'Leg Day', description: 'Quads, glutes, calves', icon: Zap },
  { value: 'full_body', label: 'Full Body', description: 'Complete session', icon: HeartPulse },
  { value: 'cardio', label: 'Cardio', description: 'Conditioning work', icon: Bike },
  { value: 'custom', label: 'Custom', description: 'Build your own', icon: Sparkles },
];

export default function StartWorkoutPage() {
  const [selectedType, setSelectedType] = useState<WorkoutType | null>('push');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleStartWorkout = async () => {
    if (!selectedType) {
      setError('Please select a workout type');
      return;
    }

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

      const { data: session, error: sessionError } = await supabase
        .from('workout_sessions')
        .insert({
          user_id: user.id,
          workout_type: selectedType,
          started_at: new Date().toISOString(),
          status: 'active',
        })
        .select()
        .single();

      if (sessionError) {
        setError(sessionError.message);
        return;
      }

      router.push(`/workout/${session.id}/log`);
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PhoneShell activeTab="home" className="flex px-5 pt-10">
      <div className="flex min-h-[calc(100vh-150px)] w-full flex-col">
        <section>
          <p className="mb-3 text-[15px] font-black uppercase tracking-[0.2em] text-[#ff6333]">
            Check in
          </p>
          <h1 className="text-[33px] font-black leading-tight tracking-[-0.06em]">Start Workout</h1>
          <p className="mt-2 text-[18px] leading-[1.45] text-[#b7beca]">
            Choose your session and start logging the win.
          </p>
        </section>

        <section className="mt-8 grid grid-cols-2 gap-[14px]">
          {workoutTypes.map(({ value, label, description, icon: Icon }) => {
            const selected = selectedType === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => setSelectedType(value)}
                className={cn(
                  'flex min-h-[150px] flex-col items-start justify-between rounded-[18px] border bg-[#1a1a1a] p-5 text-left transition',
                  selected ? 'border-[#ff6333] shadow-[0_0_0_1px_#ff6333]' : 'border-[#2d2d2d]'
                )}
              >
                <span
                  className={cn(
                    'flex size-12 items-center justify-center rounded-[14px]',
                    selected ? 'bg-[#ff6333] text-white' : 'bg-[#2a2a2a] text-white'
                  )}
                >
                  <Icon className="size-6" strokeWidth={2.4} />
                </span>
                <span>
                  <span className="block text-[18px] font-black tracking-[-0.04em]">{label}</span>
                  <span className="mt-1 block text-[13px] font-semibold leading-snug text-[#b7beca]">
                    {description}
                  </span>
                </span>
              </button>
            );
          })}
        </section>

        <section className="mt-7 rounded-[18px] border border-[#008a50] bg-[#002a17] px-5 py-4 text-center text-[16px] leading-snug">
          <span className="font-black text-[#00f080]">Pro tip:</span> Log one exercise at a time. Momentum first,
          perfection later.
        </section>

        {error ? (
          <p className="mt-5 rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
            {error}
          </p>
        ) : null}

        <div className="mt-auto pt-8">
          <PrimaryAction onClick={handleStartWorkout} disabled={loading || !selectedType}>
            {loading ? 'Starting Session...' : 'Start Gym Session'}
          </PrimaryAction>
        </div>
      </div>
    </PhoneShell>
  );
}
