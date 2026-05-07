import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { calculateMuscleSummary, calculateTopLift } from '@/lib/calculations';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutExercise } from '@/types/workout';

type LiveLiftMapPreviewProps = {
  exercises: WorkoutExercise[];
  totalVolume: number;
  totalSets: number;
};

export function LiveLiftMapPreview({ exercises, totalVolume, totalSets }: LiveLiftMapPreviewProps) {
  const topLift = calculateTopLift(exercises);
  const focus =
    Object.entries(calculateMuscleSummary(exercises))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([muscle]) => muscleLabels[muscle as keyof typeof muscleLabels])
      .join(' • ') || 'No focus yet';

  return (
    <AppCard style={styles.card}>
      <View>
        <Text style={styles.eyebrow}>Live Card Preview</Text>
        <Text style={styles.title}>Your LiftMap is building</Text>
      </View>

      <View style={styles.grid}>
        <PreviewStat label="Current Top Lift" value={topLift.exerciseName ? `${topLift.weight} kg` : 'No top lift yet'} subtext={topLift.exerciseName ?? undefined} />
        <PreviewStat label="Focus" value={focus} />
        <PreviewStat label="Volume" value={`${Math.round(totalVolume).toLocaleString()} kg`} />
        <PreviewStat label="Sets" value={`${totalSets}`} />
      </View>
    </AppCard>
  );
}

function PreviewStat({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      {subtext ? <Text style={styles.statSubtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  eyebrow: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 21,
    fontWeight: '900',
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  stat: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexGrow: 1,
    minWidth: '46%',
    padding: spacing.md,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 5,
  },
  statSubtext: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 3,
  },
});
