'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { muscleLabels } from '@/lib/liftmap/constants';
import type { MuscleGroup } from '@/lib/liftmap/types';

export type AddSetTarget = {
  exerciseName: string;
  muscleGroup: MuscleGroup;
};

type AddSetModalProps = {
  visible: boolean;
  target: AddSetTarget | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (input: { reps: number; weight: number }) => Promise<void>;
};

export function AddSetModal({ visible, target, loading, onClose, onSubmit }: AddSetModalProps) {
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('0');

  useEffect(() => {
    if (visible) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReps('10');
      setWeight('0');
    }
  }, [visible, target?.exerciseName]);

  if (!visible) {
    return null;
  }

  async function handleSubmit() {
    const nextReps = Number(reps);
    const nextWeight = Number(weight);

    await onSubmit({
      reps: Number.isFinite(nextReps) && nextReps > 0 ? nextReps : 10,
      weight: Number.isFinite(nextWeight) && nextWeight >= 0 ? nextWeight : 0,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button aria-label="Close" className="absolute inset-0 bg-black/60" onClick={onClose} type="button" />
      <div className="relative w-full max-w-[448px] rounded-t-[28px] border border-[#262626] bg-[#141414] px-6 pb-6 pt-5">
        <div className="mx-auto mb-4 h-1 w-11 rounded-full bg-[#262626]" />
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="text-[24px] font-bold text-white">Add Set</div>
            <div className="mt-1 text-[14px] text-[#888888]">
              {target?.exerciseName ?? 'Exercise'} - {target ? muscleLabels[target.muscleGroup] : 'Muscle'}
            </div>
          </div>
          <button className="flex size-9 items-center justify-center text-[#888888]" onClick={onClose} type="button">
            <X size={22} />
          </button>
        </div>

        <div className="mb-7 grid grid-cols-2 gap-[10px]">
          <NumberField label="Reps" onChange={setReps} value={reps} />
          <NumberField label="Kg" onChange={setWeight} value={weight} />
        </div>

        <AppButton loading={loading} onClick={handleSubmit} title="Add Set" />
      </div>
    </div>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[12px] font-bold text-[#888888]">{label}</span>
      <input
        className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-3 text-center text-[17px] text-white outline-none"
        inputMode="numeric"
        onChange={(event) => onChange(event.target.value)}
        placeholder="0"
        value={value}
      />
    </label>
  );
}
