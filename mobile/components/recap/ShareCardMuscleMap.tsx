import { LinearGradient } from 'expo-linear-gradient';
import { Flame } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { defaultQuote } from '@/lib/constants';
import { palette, radius, typefaces } from '@/src/theme';
import type { MuscleGroup } from '@/types/workout';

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
  quote = defaultQuote,
}: ShareCardMuscleMapProps) {
  const active = (muscle: MuscleGroup) => focusMuscles.includes(muscle);

  return (
    <LinearGradient colors={[palette.background, palette.card, '#121212']} style={styles.card}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <View style={styles.top}>
        <Text style={styles.brand}>LIFTMAP</Text>
        <View style={styles.badge}>
          <Flame color={palette.green} size={12} />
          <Text style={styles.badgeText}>{streakLabel}</Text>
        </View>
      </View>

      <View style={styles.heroCopy}>
        <Text style={styles.kicker}>{"TODAY'S MUSCLE MAP"}</Text>
        <Text style={styles.title}>{workoutTitle}</Text>
        <Text style={styles.meta}>
          {name} • {durationMinutes} min
        </Text>
      </View>

      <View style={styles.mapShell}>
        <Svg height={214} viewBox="0 0 180 214" width={180}>
          <G>
            <Circle cx="90" cy="24" fill={palette.border} r="14" />

            <Ellipse cx="58" cy="48" fill={active('shoulders') ? palette.orange : palette.border} opacity={active('shoulders') ? 0.95 : 0.9} rx="18" ry="10" />
            <Ellipse cx="122" cy="48" fill={active('shoulders') ? palette.orange : palette.border} opacity={active('shoulders') ? 0.95 : 0.9} rx="18" ry="10" />

            <Path
              d="M68 56 C74 50, 82 46, 90 46 C98 46, 106 50, 112 56 L106 82 C101 88, 96 91, 90 91 C84 91, 79 88, 74 82 Z"
              fill={active('chest') ? palette.orange : '#2b2b2b'}
              opacity={active('chest') ? 0.95 : 1}
            />

            <Rect
              fill={active('abs') ? palette.orangeLight ?? palette.orangeSoft : '#242424'}
              height="42"
              opacity={active('abs') ? 0.92 : 1}
              rx="10"
              width="32"
              x="74"
              y="88"
            />
            <Rect fill={palette.background} height="4" rx="2" width="28" x="76" y="100" />
            <Rect fill={palette.background} height="4" rx="2" width="28" x="76" y="112" />

            <Path
              d="M50 58 C42 70, 40 84, 42 98 C44 110, 48 121, 52 132"
              fill="none"
              opacity={active('biceps') || active('triceps') ? 0.95 : 0.82}
              stroke={active('biceps') || active('triceps') ? palette.orange : palette.border}
              strokeLinecap="round"
              strokeWidth="12"
            />
            <Path
              d="M130 58 C138 70, 140 84, 138 98 C136 110, 132 121, 128 132"
              fill="none"
              opacity={active('biceps') || active('triceps') ? 0.95 : 0.82}
              stroke={active('biceps') || active('triceps') ? palette.orange : palette.border}
              strokeLinecap="round"
              strokeWidth="12"
            />

            <Ellipse cx="76" cy="147" fill={active('glutes') || active('hamstrings') ? palette.orange : '#292929'} opacity={active('glutes') || active('hamstrings') ? 0.92 : 1} rx="15" ry="12" />
            <Ellipse cx="104" cy="147" fill={active('glutes') || active('hamstrings') ? palette.orange : '#292929'} opacity={active('glutes') || active('hamstrings') ? 0.92 : 1} rx="15" ry="12" />

            <Path
              d="M72 157 C69 170, 67 184, 66 201"
              fill="none"
              opacity={active('quads') || active('hamstrings') ? 0.95 : 0.9}
              stroke={active('quads') || active('hamstrings') ? palette.orange : palette.border}
              strokeLinecap="round"
              strokeWidth="14"
            />
            <Path
              d="M108 157 C111 170, 113 184, 114 201"
              fill="none"
              opacity={active('quads') || active('hamstrings') ? 0.95 : 0.9}
              stroke={active('quads') || active('hamstrings') ? palette.orange : palette.border}
              strokeLinecap="round"
              strokeWidth="14"
            />

            <Path
              d="M65 198 C64 205, 63 209, 62 212"
              fill="none"
              opacity={active('calves') ? 0.98 : 0.88}
              stroke={active('calves') ? palette.orangeSoft : '#313131'}
              strokeLinecap="round"
              strokeWidth="11"
            />
            <Path
              d="M115 198 C116 205, 117 209, 118 212"
              fill="none"
              opacity={active('calves') ? 0.98 : 0.88}
              stroke={active('calves') ? palette.orangeSoft : '#313131'}
              strokeLinecap="round"
              strokeWidth="11"
            />
          </G>
        </Svg>

        <Text style={styles.focusLabel}>{focus}</Text>
        <View style={styles.focusChips}>
          {focusMuscles.map((muscle) => (
            <View key={muscle} style={[styles.focusChip, active(muscle) && styles.focusChipActive]}>
              <Text style={[styles.focusChipText, active(muscle) && styles.focusChipTextActive]}>{muscleLabel(muscle)}</Text>
            </View>
          ))}
          {active('back') ? (
            <View style={[styles.focusChip, styles.focusChipActive]}>
              <Text style={[styles.focusChipText, styles.focusChipTextActive]}>Back</Text>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statBlock}>
          <Text style={styles.statLabel}>Top Lift</Text>
          <Text style={styles.topLiftValue}>{topLiftWeight || 0} kg</Text>
          <Text style={styles.statMeta}>{topLiftExercise || 'No lift yet'}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.rowStats}>
          <View style={styles.rowStat}>
            <Text style={styles.statLabel}>Volume</Text>
            <Text style={styles.rowValue}>{Math.round(totalVolume).toLocaleString()} kg moved</Text>
          </View>
          <View style={styles.rowStat}>
            <Text style={styles.statLabel}>Sets</Text>
            <Text style={styles.rowValue}>{totalSets} sets</Text>
          </View>
          <View style={styles.rowStat}>
            <Text style={styles.statLabel}>Duration</Text>
            <Text style={styles.rowValue}>{durationMinutes} min</Text>
          </View>
        </View>
      </View>

      <Text style={styles.quote}>{`"${quote}"`}</Text>
    </LinearGradient>
  );
}

function muscleLabel(muscle: MuscleGroup) {
  if (muscle === 'shoulders') return 'Shoulders';
  if (muscle === 'triceps') return 'Triceps';
  if (muscle === 'hamstrings') return 'Hamstrings';
  return muscle.charAt(0).toUpperCase() + muscle.slice(1);
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.background,
    borderColor: palette.border,
    borderRadius: 34,
    borderWidth: 1,
    height: 560,
    justifyContent: 'space-between',
    overflow: 'hidden',
    padding: 24,
    position: 'relative',
    width: 315,
  },
  glowTop: {
    backgroundColor: 'rgba(255,107,53,0.18)',
    borderRadius: 180,
    height: 220,
    position: 'absolute',
    right: -80,
    top: -80,
    width: 220,
  },
  glowBottom: {
    backgroundColor: 'rgba(16,185,129,0.08)',
    borderRadius: 180,
    bottom: -110,
    height: 220,
    left: -70,
    position: 'absolute',
    width: 220,
  },
  top: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  brand: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2.2,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: 'rgba(16,185,129,0.14)',
    borderColor: 'rgba(16,185,129,0.22)',
    borderRadius: radius.pill,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
  },
  heroCopy: {
    gap: 6,
  },
  kicker: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 34,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  mapShell: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 28,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 16,
  },
  focusLabel: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 14,
    fontWeight: '700',
    justifyContent: 'center',
    marginTop: 8,
  },
  focusChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
    marginTop: 10,
  },
  focusChip: {
    backgroundColor: '#1f1f1f',
    borderColor: palette.border,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  focusChipActive: {
    backgroundColor: 'rgba(255,107,53,0.12)',
    borderColor: 'rgba(255,107,53,0.32)',
  },
  focusChipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
  },
  focusChipTextActive: {
    color: palette.orange,
  },
  statsCard: {
    backgroundColor: 'rgba(20,20,20,0.94)',
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
  },
  statBlock: {
    gap: 4,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statMeta: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
  },
  topLiftValue: {
    color: palette.orange,
    fontFamily: typefaces.display,
    fontSize: 34,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    height: 1,
    marginVertical: 14,
  },
  rowStats: {
    gap: 10,
  },
  rowStat: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  quote: {
    color: 'rgba(255,255,255,0.78)',
    fontFamily: typefaces.display,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
});
