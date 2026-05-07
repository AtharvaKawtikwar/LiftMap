'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Activity, Plus, Scale, Timer } from 'lucide-react';

import {
  ErrorScreen,
  gymInputClass,
  gymSelectClass,
  LoadingScreen,
  PhoneShell,
  PrimaryAction,
} from '@/components/gymstreak/ui';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { createClient } from '@/lib/supabase/client';
import {
  calculateExerciseVolume,
  calculateTotalSets,
  calculateTotalVolume,
} from '@/lib/workout-calculations';
import { MuscleGroup, WorkoutExercise, WorkoutSession } from '@/types/workout';

const exerciseSchema = z.object({
  exercise_name: z.string().min(1, 'Exercise name is required'),
  primary_muscle: z.enum([
    'chest',
    'back',
    'shoulders',
    'biceps',
    'triceps',
    'abs',
    'quads',
    'hamstrings',
    'glutes',
    'calves',
  ]),
  sets: z.number().min(1, 'Sets must be at least 1'),
  reps: z.number().min(1, 'Reps must be at least 1'),
  weight_kg: z.number().min(0, 'Weight cannot be negative'),
});

type ExerciseForm = z.infer<typeof exerciseSchema>;

const muscleGroups: { value: MuscleGroup; label: string }[] = [
  { value: 'chest', label: 'Chest' },
  { value: 'back', label: 'Back' },
  { value: 'shoulders', label: 'Shoulders' },
  { value: 'biceps', label: 'Biceps' },
  { value: 'triceps', label: 'Triceps' },
  { value: 'abs', label: 'Abs' },
  { value: 'quads', label: 'Quads' },
  { value: 'hamstrings', label: 'Hamstrings' },
  { value: 'glutes', label: 'Glutes' },
  { value: 'calves', label: 'Calves' },
];

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="mt-2 text-sm font-bold text-[#ff7b65]">{message}</p>;
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function LogWorkoutPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;
  const router = useRouter();

  const [session, setSession] = useState<WorkoutSession | null>(null);
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [finishing, setFinishing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ExerciseForm>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: {
      exercise_name: '',
      primary_muscle: 'chest',
      sets: 3,
      reps: 10,
      weight_kg: 0,
    },
  });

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

        const { data: sessionData, error: sessionError } = await supabase
          .from('workout_sessions')
          .select('*')
          .eq('id', sessionId)
          .eq('user_id', user.id)
          .single();

        if (sessionError) {
          setError('Session not found');
          return;
        }

        const { data: exercisesData, error: exercisesError } = await supabase
          .from('workout_exercises')
          .select('*')
          .eq('session_id', sessionId)
          .order('id');

        if (exercisesError) {
          setError('Failed to load exercises');
          return;
        }

        setSession(sessionData);
        setExercises(exercisesData || []);
      } catch {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [sessionId, router]);

  useEffect(() => {
    if (!session) return;

    const interval = setInterval(() => {
      const startTime = new Date(session.started_at).getTime();
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [session]);

  const onAddExercise = async (data: ExerciseForm) => {
    if (!session) return;

    try {
      const supabase = createClient();
      const { data: newExercise, error } = await supabase
        .from('workout_exercises')
        .insert({
          session_id: session.id,
          exercise_name: data.exercise_name,
          muscle_groups: [data.primary_muscle],
          sets: data.sets,
          reps: data.reps,
          weight_kg: data.weight_kg,
        })
        .select()
        .single();

      if (error) {
        setError(error.message);
        return;
      }

      setExercises((prev) => [...prev, newExercise]);
      reset({
        exercise_name: '',
        primary_muscle: data.primary_muscle,
        sets: data.sets,
        reps: data.reps,
        weight_kg: data.weight_kg,
      });
    } catch {
      setError('Failed to add exercise');
    }
  };

  const handleFinishWorkout = async () => {
    if (!session) return;

    setFinishing(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data: exercisesData, error: exercisesError } = await supabase
        .from('workout_exercises')
        .select('*')
        .eq('session_id', sessionId);

      if (exercisesError) {
        setError('Failed to fetch exercises');
        return;
      }

      const latestExercises = exercisesData || [];
      const totalVolume = calculateTotalVolume(latestExercises);
      const totalSets = calculateTotalSets(latestExercises);
      const startTime = new Date(session.started_at).getTime();
      const durationMinutes = Math.round((Date.now() - startTime) / (1000 * 60));

      const { error: updateError } = await supabase
        .from('workout_sessions')
        .update({
          ended_at: new Date().toISOString(),
          duration_minutes: durationMinutes,
          total_volume: totalVolume,
          total_sets: totalSets,
          status: 'completed',
        })
        .eq('id', sessionId)
        .eq('user_id', session.user_id);

      if (updateError) {
        setError('Failed to finish workout');
        return;
      }

      try {
        await fetch('/api/ai/workout-recap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
      } catch (aiError) {
        console.error('AI recap generation failed:', aiError);
      }

      router.push(`/workout/${sessionId}/recap`);
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setFinishing(false);
    }
  };

  if (loading) return <LoadingScreen label="Loading workout" />;
  if (error || !session) return <ErrorScreen message={error || 'Session not found'} />;

  const totalVolume = calculateTotalVolume(exercises);
  const totalSets = calculateTotalSets(exercises);

  return (
    <PhoneShell showNav={false} className="px-5 pb-32 pt-10">
      <header className="mb-7">
        <p className="mb-2 text-[15px] font-black uppercase tracking-[0.2em] text-[#ff6333]">
          Active workout
        </p>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-black capitalize leading-tight tracking-[-0.06em]">
              {session.workout_type.replace('_', ' ')}
            </h1>
            <p className="mt-2 text-[17px] text-[#b7beca]">Log each lift while the pump is fresh.</p>
          </div>
          <div className="rounded-[16px] bg-[#191919] px-4 py-3 text-center">
            <Timer className="mx-auto mb-1 size-5 text-[#00f080]" />
            <div className="font-mono text-[20px] font-black">{formatTime(elapsedTime)}</div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-[14px]">
        <div className="rounded-[16px] border border-[#8a431f] bg-linear-to-br from-[#422013] via-[#353217] to-[#063c22] p-5">
          <Scale className="mb-5 size-7 text-[#ff6333]" />
          <div className="text-[30px] font-black tracking-[-0.06em]">{totalVolume.toLocaleString()}</div>
          <p className="mt-2 text-[15px] text-[#b7beca]">Volume</p>
        </div>
        <div className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5">
          <Activity className="mb-5 size-7 text-[#00f080]" />
          <div className="text-[30px] font-black tracking-[-0.06em]">{totalSets}</div>
          <p className="mt-2 text-[15px] text-[#b7beca]">Total Sets</p>
        </div>
      </section>

      <form
        onSubmit={handleSubmit(onAddExercise)}
        className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-[13px] bg-[#2a140e] text-[#ff6333]">
            <Plus className="size-6" />
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.04em]">Add Exercise</h2>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="exercise_name" className="mb-2 block text-sm font-black text-[#b7beca]">
              Exercise Name
            </Label>
            <Input id="exercise_name" {...register('exercise_name')} placeholder="Bench Press" className={gymInputClass} />
            <ErrorText message={errors.exercise_name?.message} />
          </div>

          <div>
            <Label htmlFor="primary_muscle" className="mb-2 block text-sm font-black text-[#b7beca]">
              Primary Muscle
            </Label>
            <Select onValueChange={(value) => setValue('primary_muscle', value as MuscleGroup)}>
              <SelectTrigger id="primary_muscle" className={gymSelectClass}>
                <SelectValue placeholder="Select muscle group" />
              </SelectTrigger>
              <SelectContent className="border border-[#2d2d2d] bg-[#191919] text-white">
                {muscleGroups.map((muscle) => (
                  <SelectItem key={muscle.value} value={muscle.value}>
                    {muscle.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ErrorText message={errors.primary_muscle?.message} />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label htmlFor="sets" className="mb-2 block text-sm font-black text-[#b7beca]">
                Sets
              </Label>
              <Input id="sets" type="number" {...register('sets', { valueAsNumber: true })} className={gymInputClass} />
              <ErrorText message={errors.sets?.message} />
            </div>
            <div>
              <Label htmlFor="reps" className="mb-2 block text-sm font-black text-[#b7beca]">
                Reps
              </Label>
              <Input id="reps" type="number" {...register('reps', { valueAsNumber: true })} className={gymInputClass} />
              <ErrorText message={errors.reps?.message} />
            </div>
            <div>
              <Label htmlFor="weight_kg" className="mb-2 block text-sm font-black text-[#b7beca]">
                KG
              </Label>
              <Input
                id="weight_kg"
                type="number"
                step="0.5"
                {...register('weight_kg', { valueAsNumber: true })}
                className={gymInputClass}
              />
              <ErrorText message={errors.weight_kg?.message} />
            </div>
          </div>

          <Button
            type="submit"
            className="h-13 w-full rounded-[16px] bg-[#2a2a2a] text-[16px] font-black text-white hover:bg-[#333]"
          >
            Add Exercise
          </Button>
        </div>
      </form>

      <section className="mt-7 space-y-3">
        <h2 className="text-[22px] font-black tracking-[-0.04em]">Logged Exercises</h2>
        {exercises.length === 0 ? (
          <div className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6 text-center text-[#b7beca]">
            No exercises yet. Add the first set.
          </div>
        ) : (
          exercises.map((exercise) => (
            <div key={exercise.id} className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[18px] font-black tracking-[-0.03em]">{exercise.exercise_name}</h3>
                  <p className="mt-2 text-[15px] text-[#b7beca]">
                    {exercise.sets} x {exercise.reps} @ {exercise.weight_kg}kg
                  </p>
                </div>
                <span className="rounded-full bg-[#2a140e] px-3 py-1 text-sm font-black text-[#ff6333]">
                  {calculateExerciseVolume(exercise.sets, exercise.reps, exercise.weight_kg || 0)}
                </span>
              </div>
            </div>
          ))
        )}
      </section>

      {error ? (
        <p className="mt-5 rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
          {error}
        </p>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] bg-linear-to-t from-[#080808] via-[#080808] to-transparent px-5 pb-5 pt-10">
        <PrimaryAction onClick={handleFinishWorkout} disabled={finishing}>
          {finishing ? 'Finishing Workout...' : 'Finish Workout'}
        </PrimaryAction>
      </div>
    </PhoneShell>
  );
}
