'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Hash, Plus, TrendingUp } from 'lucide-react';

import { EmptyState } from '@/components/liftmap/common/EmptyState';
import { AddExerciseModal } from '@/components/liftmap/workout/AddExerciseModal';
import { AddSetModal, type AddSetTarget } from '@/components/liftmap/workout/AddSetModal';
import type { ExerciseGroup } from '@/components/liftmap/workout/ActiveExerciseCard';
import { ExerciseList } from '@/components/liftmap/workout/ExerciseList';
import { WorkoutSummaryBar } from '@/components/liftmap/workout/WorkoutSummaryBar';
import { WorkoutTimer } from '@/components/liftmap/workout/WorkoutTimer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateTotalSets, calculateTotalVolume } from '@/lib/liftmap/calculations';
import { workoutTypeLabels } from '@/lib/liftmap/constants';

export default function WorkoutLogPage() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const { loading: authLoading, isDemoMode, session: authSession, profile } = useAuth();
  const { addExercise, deleteExerciseGroup, finishWorkout, getSession } = useWorkout();
  const [finishing, setFinishing] = useState(false);
  const [addingSet, setAddingSet] = useState(false);
  const [deletingGroupKey, setDeletingGroupKey] = useState<string | null>(null);
  const [exerciseModalOpen, setExerciseModalOpen] = useState(false);
  const [setTarget, setSetTarget] = useState<AddSetTarget | null>(null);
  const session = getSession(params.sessionId);
  const totalVolume = useMemo(() => calculateTotalVolume(session?.exercises ?? []), [session?.exercises]);
  const totalSets = useMemo(() => calculateTotalSets(session?.exercises ?? []), [session?.exercises]);

  useEffect(() => {
    if (!authLoading && !isDemoMode && !authSession) {
      router.replace('/auth/login');
      return;
    }
    if (!authLoading && !isDemoMode && !profile) {
      router.replace('/onboarding');
    }
  }, [authLoading, authSession, isDemoMode, profile, router]);

  async function handleFinish() {
    if (!session) {
      return;
    }

    if (session.exercises.length === 0) {
      window.alert('No exercises logged. Add at least one exercise so your recap has something real to celebrate.');
      return;
    }

    setFinishing(true);
    try {
      await finishWorkout(session.id);
      router.replace(`/workout/${session.id}/recap`);
    } catch (error) {
      window.alert(`Could not finish workout: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setFinishing(false);
    }
  }

  function handleStartSetForGroup(group: ExerciseGroup) {
    setSetTarget({
      exerciseName: group.exerciseName,
      muscleGroup: group.muscleGroup,
    });
  }

  function handleExerciseContinue(target: AddSetTarget) {
    setExerciseModalOpen(false);
    setSetTarget(target);
  }

  async function handleAddSet(input: { reps: number; weight: number }) {
    if (!session || !setTarget) {
      return;
    }

    setAddingSet(true);
    try {
      await addExercise(session.id, {
        exerciseName: setTarget.exerciseName,
        muscleGroup: setTarget.muscleGroup,
        sets: 1,
        ...input,
      });
      setSetTarget(null);
    } catch (error) {
      window.alert(`Could not add set: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setAddingSet(false);
    }
  }

  function handleDeleteGroup(group: ExerciseGroup) {
    if (!session) {
      return;
    }

    const confirmed = window.confirm(`Remove ${group.exerciseName} and all logged sets from this workout?`);
    if (!confirmed) {
      return;
    }

    setDeletingGroupKey(group.key);
    void deleteExerciseGroup(session.id, {
      exerciseName: group.exerciseName,
      muscleGroup: group.muscleGroup,
    })
      .catch((error) => {
        window.alert(`Could not delete exercise: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
      })
      .finally(() => {
        setDeletingGroupKey(null);
      });
  }

  if (authLoading) {
    return <CenteredLoader label="Loading workout" />;
  }

  if (!session) {
    return (
      <PhoneShell>
        <div className="px-6 pt-7">
          <EmptyState
            description="This can happen after a refresh before the active session is restored. Start a new gym session to continue."
            onPress={() => router.replace('/start')}
            title="Workout not found"
            ctaLabel="Start Workout"
          />
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell>
      <div className="min-h-screen bg-[#0a0a0a]">
        <div className="border-b-2 border-[#262626] bg-[#0a0a0a] px-6 py-4">
          <div className="mb-[14px] flex items-center justify-between">
            <button className="flex size-7 items-center justify-center text-[#888888]" onClick={() => router.replace('/start')} type="button">
              <ChevronLeft size={26} strokeWidth={2.4} />
            </button>
            <h1 className="text-[22px] font-bold capitalize text-white">{workoutTypeLabels[session.workoutType]}</h1>
            <div className="size-7" />
          </div>

          <div className="flex items-center justify-between">
            <WorkoutTimer startedAt={session.startedAt} />
            <div className="flex items-center gap-4">
              <HeaderMetric icon={<TrendingUp className="text-[#888888]" size={16} />} value={`${Math.round(totalVolume).toLocaleString()} kg`} />
              <HeaderMetric icon={<Hash className="text-[#888888]" size={16} />} value={`${totalSets} sets`} />
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[448px] flex-col gap-5 px-6 pb-[118px] pt-6">
          <ExerciseList
            deletingGroupKey={deletingGroupKey}
            exercises={session.exercises}
            onAddSet={handleStartSetForGroup}
            onDeleteGroup={handleDeleteGroup}
          />

          <button
            className="flex min-h-16 items-center justify-center gap-3 rounded-[24px] border border-[#262626] bg-[#141414] p-[18px] text-[16px] font-bold text-white active:opacity-75"
            onClick={() => setExerciseModalOpen(true)}
            type="button"
          >
            <span className="flex size-[34px] items-center justify-center rounded-full bg-[#1a1a1a]">
              <Plus size={22} strokeWidth={2.5} />
            </span>
            <span>Add Exercise</span>
          </button>
        </div>

        <WorkoutSummaryBar loading={finishing} onFinish={handleFinish} totalSets={totalSets} totalVolume={totalVolume} />

        <AddExerciseModal
          onClose={() => setExerciseModalOpen(false)}
          onContinue={handleExerciseContinue}
          visible={exerciseModalOpen}
          workoutType={session.workoutType}
        />
        <AddSetModal
          loading={addingSet}
          onClose={() => setSetTarget(null)}
          onSubmit={handleAddSet}
          target={setTarget}
          visible={Boolean(setTarget)}
        />
      </div>
    </PhoneShell>
  );
}

function HeaderMetric({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-[5px]">
      {icon}
      <span className="text-[13px] font-bold text-[#888888]">{value}</span>
    </div>
  );
}
