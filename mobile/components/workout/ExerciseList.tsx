import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { calculateTopLift } from '@/lib/calculations';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutExercise } from '@/types/workout';

type ExerciseListProps = {
  exercises: WorkoutExercise[];
};

export function ExerciseList({ exercises }: ExerciseListProps) {
  const topLift = calculateTopLift(exercises);

  if (exercises.length === 0) {
    return (
      <AppCard>
        <Text style={styles.emptyTitle}>No exercises yet</Text>
        <Text style={styles.emptyText}>Tap a quick add chip or type your first lift.</Text>
      </AppCard>
    );
  }

  return (
    <View style={styles.list}>
      {exercises.map((exercise) => {
        const isTopLift = topLift.exerciseName === exercise.exerciseName && exercise.weight > 0;

        return (
          <AppCard key={exercise.id} style={[styles.row, isTopLift && styles.topLiftRow]}>
            <View style={styles.header}>
              <View>
                <View style={styles.nameRow}>
                  <Text style={styles.name}>{exercise.exerciseName}</Text>
                  {isTopLift ? <Text style={styles.topLiftPill}>Top lift</Text> : null}
                </View>
                <Text style={styles.meta}>{muscleLabels[exercise.muscleGroup]}</Text>
              </View>
              <Text style={styles.volume}>{Math.round(exercise.volume).toLocaleString()} kg</Text>
            </View>
            <Text style={styles.setLine}>
              {exercise.sets} x {exercise.reps} x {exercise.weight} kg
            </Text>
          </AppCard>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  row: {
    gap: spacing.sm,
    padding: 20,
  },
  topLiftRow: {
    borderColor: palette.orange,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  nameRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  topLiftPill: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
    borderRadius: radius.pill,
    borderWidth: 1,
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
    textTransform: 'uppercase',
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  volume: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  setLine: {
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  emptyTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
});
