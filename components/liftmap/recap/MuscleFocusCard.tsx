import { AppCard } from '@/components/liftmap/common/AppCard';
import { calculateMuscleSummary } from '@/lib/liftmap/calculations';
import { muscleLabels } from '@/lib/liftmap/constants';
import type { WorkoutExercise } from '@/lib/liftmap/types';

export function MuscleFocusCard({ exercises }: { exercises: WorkoutExercise[] }) {
  const summary = calculateMuscleSummary(exercises);
  const muscles = Object.entries(summary)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <AppCard>
      <div className="text-[20px] font-bold text-white">Muscle Focus</div>
      <div className="mt-[14px] flex flex-wrap gap-[10px]">
        {muscles.length > 0 ? (
          muscles.map(([muscle, sets]) => (
            <div key={muscle} className="rounded-full border border-[rgba(255,107,53,0.28)] bg-[rgba(255,107,53,0.10)] px-3 py-2">
              <span className="text-[12px] font-bold text-[#ff6b35]">
                {muscleLabels[muscle as keyof typeof muscleLabels]} | {sets} sets
              </span>
            </div>
          ))
        ) : (
          <div className="text-[13px] text-[#888888]">No exercises logged yet.</div>
        )}
      </div>
    </AppCard>
  );
}
