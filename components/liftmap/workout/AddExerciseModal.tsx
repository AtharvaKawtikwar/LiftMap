'use client';

import { useMemo, useState } from 'react';
import { X } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { getExercisesByWorkoutType } from '@/lib/liftmap/exercise-library';
import { muscleLabels } from '@/lib/liftmap/constants';
import type { MuscleGroup, WorkoutType } from '@/lib/liftmap/types';
import { cn } from '@/lib/utils';
import type { AddSetTarget } from './AddSetModal';

const muscleGroups = Object.keys(muscleLabels) as MuscleGroup[];

type AddExerciseModalProps = {
  visible: boolean;
  workoutType: WorkoutType;
  onClose: () => void;
  onContinue: (target: AddSetTarget) => void;
};

export function AddExerciseModal({ visible, workoutType, onClose, onContinue }: AddExerciseModalProps) {
  const suggestions = useMemo(() => {
    const scoped = getExercisesByWorkoutType(workoutType);
    return (scoped.length > 0 ? scoped : getExercisesByWorkoutType('push')).slice(0, 8);
  }, [workoutType]);
  const [exerciseName, setExerciseName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>('chest');

  if (!visible) {
    return null;
  }

  function handleClose() {
    setExerciseName('');
    setMuscleGroup('chest');
    onClose();
  }

  function handleContinue() {
    const nextName = exerciseName.trim();
    if (!nextName) {
      return;
    }

    onContinue({ exerciseName: nextName, muscleGroup });
    setExerciseName('');
    setMuscleGroup('chest');
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button aria-label="Close" className="absolute inset-0 bg-black/60" onClick={handleClose} type="button" />
      <div className="relative max-h-[88%] w-full max-w-[448px] overflow-y-auto rounded-t-[28px] border border-[#262626] bg-[#141414] px-6 pb-6 pt-5">
        <div className="mx-auto mb-4 h-1 w-11 rounded-full bg-[#262626]" />
        <div className="mb-6 flex items-center justify-between">
          <div className="text-[24px] font-bold text-white">Add Exercise</div>
          <button className="flex size-9 items-center justify-center text-[#888888]" onClick={handleClose} type="button">
            <X size={22} />
          </button>
        </div>

        <div className="space-y-7">
          <div className="space-y-[10px]">
            <div className="text-[14px] font-bold text-[#888888]">Quick add</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((exercise) => (
                <button
                  key={exercise.id}
                  className={cn(
                    'rounded-full border border-[#262626] bg-[#1a1a1a] px-[14px] py-[9px] text-[13px] font-bold text-white',
                    exerciseName === exercise.name && 'border-[#ff6b35] bg-[rgba(255,107,53,0.05)] text-[#ff6b35]',
                  )}
                  onClick={() => {
                    setExerciseName(exercise.name);
                    setMuscleGroup(exercise.muscleGroup);
                  }}
                  type="button"
                >
                  {exercise.name}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-[10px]">
            <span className="text-[14px] font-bold text-[#888888]">Exercise name</span>
            <input
              className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none"
              onChange={(event) => setExerciseName(event.target.value)}
              placeholder="Bench Press"
              value={exerciseName}
            />
          </label>

          <div className="space-y-[10px]">
            <div className="text-[14px] font-bold text-[#888888]">Muscle group</div>
            <div className="flex flex-wrap gap-2">
              {muscleGroups.map((group) => (
                <button
                  key={group}
                  className={cn(
                    'rounded-full border border-[#262626] bg-[#1a1a1a] px-3 py-2 text-[12px] font-bold text-[#888888]',
                    muscleGroup === group && 'border-[#ff6b35] bg-[rgba(255,107,53,0.05)] text-[#ff6b35]',
                  )}
                  onClick={() => setMuscleGroup(group)}
                  type="button"
                >
                  {muscleLabels[group]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AppButton className="mt-7" disabled={!exerciseName.trim()} onClick={handleContinue} title="Continue to Add Set" />
      </div>
    </div>
  );
}
