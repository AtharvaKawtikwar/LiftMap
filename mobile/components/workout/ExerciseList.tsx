import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { muscleLabels } from '@/lib/constants';
import { palette, spacing, typefaces } from '@/src/theme';
import type { WorkoutExercise } from '@/types/workout';

type ExerciseListProps = {
  exercises: WorkoutExercise[];
};

export function ExerciseList({ exercises }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <AppCard>
        <Text style={styles.emptyTitle}>No exercises yet</Text>
        <Text style={styles.emptyText}>Add your first lift. This screen is designed for speed, not spreadsheet energy.</Text>
      </AppCard>
    );
  }

  return (
    <View style={styles.list}>
      {exercises.map((exercise) => (
        <AppCard key={exercise.id} style={styles.row}>
          <View style={styles.left}>
            <Text style={styles.name}>{exercise.exerciseName}</Text>
            <Text style={styles.meta}>
              {exercise.sets} x {exercise.reps} x {exercise.weight} kg • {muscleLabels[exercise.muscleGroup]}
            </Text>
          </View>
          <Text style={styles.volume}>{Math.round(exercise.volume).toLocaleString()} kg</Text>
        </AppCard>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  left: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    marginTop: 4,
  },
  volume: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '900',
  },
  emptyTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '900',
  },
  emptyText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
});
