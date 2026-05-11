'use client';

import { Plus, X } from 'lucide-react';

import { muscleLabels } from '@/lib/liftmap/constants';
import type { MuscleGroup, WorkoutExercise } from '@/lib/liftmap/types';

export type ExerciseGroup = {
  key: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  entries: WorkoutExercise[];
  totalVolume: number;
  totalSets: number;
  topWeight: number;
};

export function ActiveExerciseCard({
  group,
  onAddSet,
  onDelete,
  deleting,
}: {
  group: ExerciseGroup;
  onAddSet: (group: ExerciseGroup) => void;
  onDelete: (group: ExerciseGroup) => void;
  deleting?: boolean;
}) {
  return (
    <div className="space-y-[14px] rounded-[24px] border border-[#262626] bg-[#141414] p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-[19px] font-bold text-white">{group.exerciseName}</div>
          <div className="mt-[5px] text-[14px] text-[#888888]">{muscleLabels[group.muscleGroup]}</div>
        </div>
        <button
          aria-label={`Delete ${group.exerciseName}`}
          className="mr-[-6px] mt-[-4px] flex size-[34px] items-center justify-center disabled:opacity-45"
          disabled={deleting}
          onClick={() => onDelete(group)}
          type="button"
        >
          <X size={20} className="text-[#ef4444]" />
        </button>
      </div>

      {group.entries.length > 0 ? (
        <div className="space-y-[10px]">
          {group.entries.map((entry, index) => (
            <div key={entry.id} className="flex items-center gap-[10px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-3 py-[11px]">
              <div className="w-[66px] text-[13px] text-[#888888]">{entry.sets > 1 ? `${entry.sets} sets` : `Set ${index + 1}`}</div>
              <div className="flex-1 text-[14px] font-bold text-white">{entry.reps} reps</div>
              <div className="text-[14px] font-bold text-[#ff6b35]">{entry.weight} kg</div>
            </div>
          ))}
        </div>
      ) : null}

      <button
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#262626] bg-[#1a1a1a] text-[15px] font-bold text-white"
        onClick={() => onAddSet(group)}
        type="button"
      >
        <Plus size={17} />
        <span>Add Set</span>
      </button>
    </div>
  );
}
