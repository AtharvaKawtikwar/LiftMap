interface MuscleHeatmapProps {
  muscleSummary: Record<string, number>;
}

const getMuscleColor = (sets: number): string => {
  if (sets === 0) return 'fill-gray-600';
  if (sets <= 3) return 'fill-blue-500';
  if (sets <= 7) return 'fill-yellow-500';
  return 'fill-red-500';
};

export function MuscleHeatmap({ muscleSummary }: MuscleHeatmapProps) {
  return (
    <div className="space-y-4">
      {/* Body Diagram */}
      <div className="flex justify-center">
        <svg
          viewBox="0 0 200 400"
          className="w-48 h-auto border border-border rounded-lg bg-background p-2"
        >
          {/* Head */}
          <circle cx="100" cy="25" r="15" className="fill-gray-500" />

          {/* Torso Front */}
          <rect x="75" y="40" width="50" height="80" className="fill-gray-500" />

          {/* Chest */}
          <rect x="78" y="43" width="44" height="25" className={getMuscleColor(muscleSummary.chest || 0)} />

          {/* Shoulders */}
          <rect x="65" y="35" width="70" height="15" className={getMuscleColor(muscleSummary.shoulders || 0)} />

          {/* Biceps */}
          <rect x="60" y="55" width="12" height="35" className={getMuscleColor(muscleSummary.biceps || 0)} />
          <rect x="128" y="55" width="12" height="35" className={getMuscleColor(muscleSummary.biceps || 0)} />

          {/* Triceps (visible from front as arm outline) */}
          <rect x="55" y="55" width="8" height="35" className={getMuscleColor(muscleSummary.triceps || 0)} />
          <rect x="137" y="55" width="8" height="35" className={getMuscleColor(muscleSummary.triceps || 0)} />

          {/* Abs */}
          <rect x="82" y="75" width="36" height="40" className={getMuscleColor(muscleSummary.abs || 0)} />

          {/* Torso Back (simplified) */}
          <rect x="75" y="40" width="50" height="80" className="fill-gray-500 opacity-50" />
          <rect x="78" y="43" width="44" height="75" className={getMuscleColor(muscleSummary.back || 0)} />

          {/* Glutes */}
          <rect x="82" y="115" width="36" height="15" className={getMuscleColor(muscleSummary.glutes || 0)} />

          {/* Quads */}
          <rect x="82" y="135" width="12" height="50" className={getMuscleColor(muscleSummary.quads || 0)} />
          <rect x="106" y="135" width="12" height="50" className={getMuscleColor(muscleSummary.quads || 0)} />

          {/* Hamstrings (back of legs) */}
          <rect x="82" y="135" width="12" height="50" className={`${getMuscleColor(muscleSummary.hamstrings || 0)} opacity-70`} />
          <rect x="106" y="135" width="12" height="50" className={`${getMuscleColor(muscleSummary.hamstrings || 0)} opacity-70`} />

          {/* Calves */}
          <rect x="82" y="190" width="12" height="30" className={getMuscleColor(muscleSummary.calves || 0)} />
          <rect x="106" y="190" width="12" height="30" className={getMuscleColor(muscleSummary.calves || 0)} />

          {/* Arms */}
          <rect x="50" y="55" width="15" height="60" className="fill-gray-500" />
          <rect x="135" y="55" width="15" height="60" className="fill-gray-500" />

          {/* Legs */}
          <rect x="80" y="130" width="15" height="100" className="fill-gray-500" />
          <rect x="105" y="130" width="15" height="100" className="fill-gray-500" />
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-600 rounded"></div>
          <span>0 sets</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>1-3 sets</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>4-7 sets</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>8+ sets</span>
        </div>
      </div>
    </div>
  );
}