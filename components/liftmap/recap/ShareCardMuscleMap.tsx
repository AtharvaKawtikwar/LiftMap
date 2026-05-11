import type { MuscleGroup } from '@/lib/liftmap/types';

type ShareCardMuscleMapProps = {
  name: string;
  workoutTitle: string;
  durationMinutes: number;
  topLiftWeight: number;
  topLiftExercise: string;
  totalVolume: number;
  totalSets: number;
  streakLabel: string;
  focus: string;
  focusMuscles: MuscleGroup[];
  quote?: string;
};

export function ShareCardMuscleMap({
  name,
  workoutTitle,
  durationMinutes,
  topLiftWeight,
  topLiftExercise,
  totalVolume,
  totalSets,
  streakLabel,
  focus,
  focusMuscles,
  quote = 'Showed up. Put in the work.',
}: ShareCardMuscleMapProps) {
  const active = (muscle: MuscleGroup) => focusMuscles.includes(muscle);

  return (
    <div className="relative flex h-[560px] w-[315px] flex-col justify-between overflow-hidden rounded-[34px] border border-[#262626] bg-[linear-gradient(180deg,#0a0a0a_0%,#141414_55%,#121212_100%)] p-6">
      <div className="absolute right-[-80px] top-[-80px] h-[220px] w-[220px] rounded-full bg-[rgba(255,107,53,0.18)]" />
      <div className="absolute bottom-[-110px] left-[-70px] h-[220px] w-[220px] rounded-full bg-[rgba(16,185,129,0.08)]" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="text-[13px] font-bold tracking-[2.2px] text-white">LIFTMAP</div>
        <div className="flex items-center gap-1.5 rounded-full border border-[rgba(16,185,129,0.22)] bg-[rgba(16,185,129,0.14)] px-[10px] py-[5px]">
          <span className="text-[12px] text-[#10b981]">🔥</span>
          <span className="text-[11px] font-bold text-[#10b981]">{streakLabel}</span>
        </div>
      </div>

      <div className="relative z-10 space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#ff6b35]">TODAY&apos;S MUSCLE MAP</div>
        <div className="text-[32px] font-bold leading-[34px] tracking-[-0.05em] text-white">{workoutTitle}</div>
        <div className="text-[14px] text-[#888888]">
          {name} • {durationMinutes} min
        </div>
      </div>

      <div className="relative z-10 rounded-[28px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] px-[14px] py-4 text-center">
        <svg className="mx-auto" height="214" viewBox="0 0 180 214" width="180">
          <circle cx="90" cy="24" fill="#262626" r="14" />
          <ellipse cx="58" cy="48" fill={active('shoulders') ? '#ff6b35' : '#262626'} opacity={active('shoulders') ? 0.95 : 0.9} rx="18" ry="10" />
          <ellipse cx="122" cy="48" fill={active('shoulders') ? '#ff6b35' : '#262626'} opacity={active('shoulders') ? 0.95 : 0.9} rx="18" ry="10" />
          <path
            d="M68 56 C74 50, 82 46, 90 46 C98 46, 106 50, 112 56 L106 82 C101 88, 96 91, 90 91 C84 91, 79 88, 74 82 Z"
            fill={active('chest') ? '#ff6b35' : '#2b2b2b'}
            opacity={active('chest') ? 0.95 : 1}
          />
          <rect fill={active('abs') ? '#ff8c61' : '#242424'} height="42" opacity={active('abs') ? 0.92 : 1} rx="10" width="32" x="74" y="88" />
          <rect fill="#0a0a0a" height="4" rx="2" width="28" x="76" y="100" />
          <rect fill="#0a0a0a" height="4" rx="2" width="28" x="76" y="112" />
          <path
            d="M50 58 C42 70, 40 84, 42 98 C44 110, 48 121, 52 132"
            fill="none"
            opacity={active('biceps') || active('triceps') ? 0.95 : 0.82}
            stroke={active('biceps') || active('triceps') ? '#ff6b35' : '#262626'}
            strokeLinecap="round"
            strokeWidth="12"
          />
          <path
            d="M130 58 C138 70, 140 84, 138 98 C136 110, 132 121, 128 132"
            fill="none"
            opacity={active('biceps') || active('triceps') ? 0.95 : 0.82}
            stroke={active('biceps') || active('triceps') ? '#ff6b35' : '#262626'}
            strokeLinecap="round"
            strokeWidth="12"
          />
          <ellipse cx="76" cy="147" fill={active('glutes') || active('hamstrings') ? '#ff6b35' : '#292929'} opacity={active('glutes') || active('hamstrings') ? 0.92 : 1} rx="15" ry="12" />
          <ellipse cx="104" cy="147" fill={active('glutes') || active('hamstrings') ? '#ff6b35' : '#292929'} opacity={active('glutes') || active('hamstrings') ? 0.92 : 1} rx="15" ry="12" />
          <path
            d="M72 157 C69 170, 67 184, 66 201"
            fill="none"
            opacity={active('quads') || active('hamstrings') ? 0.95 : 0.9}
            stroke={active('quads') || active('hamstrings') ? '#ff6b35' : '#262626'}
            strokeLinecap="round"
            strokeWidth="14"
          />
          <path
            d="M108 157 C111 170, 113 184, 114 201"
            fill="none"
            opacity={active('quads') || active('hamstrings') ? 0.95 : 0.9}
            stroke={active('quads') || active('hamstrings') ? '#ff6b35' : '#262626'}
            strokeLinecap="round"
            strokeWidth="14"
          />
          <path
            d="M65 198 C64 205, 63 209, 62 212"
            fill="none"
            opacity={active('calves') ? 0.98 : 0.88}
            stroke={active('calves') ? '#ff8c61' : '#313131'}
            strokeLinecap="round"
            strokeWidth="11"
          />
          <path
            d="M115 198 C116 205, 117 209, 118 212"
            fill="none"
            opacity={active('calves') ? 0.98 : 0.88}
            stroke={active('calves') ? '#ff8c61' : '#313131'}
            strokeLinecap="round"
            strokeWidth="11"
          />
        </svg>

        <div className="mt-2 text-[14px] font-bold text-white">{focus}</div>
        <div className="mt-[10px] flex flex-wrap justify-center gap-1.5">
          {focusMuscles.map((muscle) => (
            <div
              key={muscle}
              className={`rounded-full border px-[10px] py-[5px] text-[11px] font-bold ${
                active(muscle)
                  ? 'border-[rgba(255,107,53,0.32)] bg-[rgba(255,107,53,0.12)] text-[#ff6b35]'
                  : 'border-[#262626] bg-[#1f1f1f] text-[#888888]'
              }`}
            >
              {muscle.charAt(0).toUpperCase() + muscle.slice(1)}
            </div>
          ))}
          {active('back') ? (
            <div className="rounded-full border border-[rgba(255,107,53,0.32)] bg-[rgba(255,107,53,0.12)] px-[10px] py-[5px] text-[11px] font-bold text-[#ff6b35]">
              Back
            </div>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(20,20,20,0.94)] p-4">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-[0.8px] text-[#888888]">Top Lift</div>
          <div className="text-[34px] font-bold tracking-[-0.05em] text-[#ff6b35]">{topLiftWeight || 0} kg</div>
          <div className="text-[15px] font-bold text-white">{topLiftExercise || 'No lift yet'}</div>
        </div>
        <div className="my-[14px] h-px bg-[rgba(255,255,255,0.08)]" />
        <div className="space-y-[10px]">
          <StatRow label="Volume" value={`${Math.round(totalVolume).toLocaleString()} kg moved`} />
          <StatRow label="Sets" value={`${totalSets} sets`} />
          <StatRow label="Duration" value={`${durationMinutes} min`} />
        </div>
      </div>

      <div className="relative z-10 text-[15px] font-bold leading-[21px] text-white/78">&quot;{quote}&quot;</div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[11px] font-bold uppercase tracking-[0.8px] text-[#888888]">{label}</span>
      <span className="text-[14px] font-bold text-white">{value}</span>
    </div>
  );
}
