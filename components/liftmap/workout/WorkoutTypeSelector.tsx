'use client';

import type { WorkoutType } from '@/lib/liftmap/types';
import { cn } from '@/lib/utils';

const workoutTypes: { id: WorkoutType; name: string; muscles: string; emoji: string }[] = [
  { id: 'push', name: 'Push', muscles: 'Chest, Shoulders, Triceps', emoji: '💪' },
  { id: 'pull', name: 'Pull', muscles: 'Back, Biceps', emoji: '🔥' },
  { id: 'legs', name: 'Legs', muscles: 'Quads, Hamstrings, Glutes', emoji: '⚡' },
  { id: 'full_body', name: 'Full Body', muscles: 'Total Body', emoji: '✨' },
  { id: 'cardio', name: 'Cardio', muscles: 'Endurance', emoji: '🏃' },
  { id: 'custom', name: 'Custom', muscles: 'Your Choice', emoji: '🎯' },
];

export function WorkoutTypeSelector({
  selected,
  onSelect,
}: {
  selected: WorkoutType;
  onSelect: (workoutType: WorkoutType) => void;
}) {
  return (
    <div className="space-y-3">
      {workoutTypes.map(({ id, name, muscles, emoji }) => {
        const active = selected === id;

        return (
          <button
            key={id}
            className={cn(
              'flex w-full items-center gap-4 rounded-xl border border-[#262626] bg-[#141414] p-5 text-left transition active:opacity-85',
              active && 'border-[#ff6b35] bg-[rgba(255,107,53,0.05)]',
            )}
            onClick={() => onSelect(id)}
            type="button"
          >
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#262626] text-2xl">{emoji}</div>
            <div className="flex-1">
              <div className="text-[18px] font-bold text-white">{name}</div>
              <div className="mt-1 text-[14px] leading-[19px] text-[#888888]">{muscles}</div>
            </div>
            {active ? (
              <div className="flex size-6 items-center justify-center rounded-full bg-[#ff6b35]">
                <div className="size-2 rounded-full bg-white" />
              </div>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
