import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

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
      .join(', ') || 'Add exercises to build focus';

  return (
    <LinearGradient colors={['rgba(255,107,53,0.12)', 'rgba(255,107,53,0.04)']} style={styles.card}>
      <Text style={styles.kicker}>Your LiftMap is building...</Text>
      <View style={styles.rows}>
        <PreviewRow label="Top Lift" value={topLift.exerciseName ? `${topLift.exerciseName} • ${topLift.weight} kg` : 'No top lift yet'} />
        <PreviewRow label="Volume" value={`${Math.round(totalVolume).toLocaleString()} kg`} />
        <PreviewRow label="Sets" value={`${totalSets}`} />
        <PreviewRow label="Focus" value={focus} />
      </View>
    </LinearGradient>
  );
}

function PreviewRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: 'rgba(255,107,53,0.22)',
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  kicker: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginBottom: 2,
  },
  rows: {
    gap: 7,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  label: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  value: {
    color: palette.orange,
    flex: 1,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'right',
  },
});
