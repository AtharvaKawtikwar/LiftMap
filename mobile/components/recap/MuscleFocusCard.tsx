import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { calculateMuscleSummary } from '@/lib/calculations';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutExercise } from '@/types/workout';

type MuscleFocusCardProps = {
  exercises: WorkoutExercise[];
};

export function MuscleFocusCard({ exercises }: MuscleFocusCardProps) {
  const summary = calculateMuscleSummary(exercises);
  const muscles = Object.entries(summary)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <AppCard>
      <Text style={styles.label}>Muscle Focus</Text>
      <View style={styles.chips}>
        {muscles.length > 0 ? (
          muscles.map(([muscle, sets]) => (
            <View key={muscle} style={styles.chip}>
              <Text style={styles.chipText}>
                {muscleLabels[muscle as keyof typeof muscleLabels]} | {sets} sets
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.empty}>No exercises logged yet.</Text>
        )}
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  label: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '700',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  chip: {
    backgroundColor: palette.surfaceWarm,
    borderColor: 'rgba(255,107,53,0.28)',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  empty: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
});
