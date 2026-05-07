import { StyleSheet, Text, View } from 'react-native';

import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutTemplateExercise } from '@/lib/exercise-library';

type TemplateExerciseCardProps = {
  exercise: WorkoutTemplateExercise;
};

export function TemplateExerciseCard({ exercise }: TemplateExerciseCardProps) {
  return (
    <View style={styles.row}>
      <View style={styles.dot} />
      <View style={styles.copy}>
        <Text style={styles.name}>{exercise.exerciseName}</Text>
        <Text style={styles.meta}>
          {muscleLabels[exercise.muscleGroup]} • {exercise.sets} x {exercise.reps}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
  },
  dot: {
    backgroundColor: palette.orange,
    borderRadius: 999,
    height: 9,
    width: 9,
  },
  copy: {
    flex: 1,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    marginTop: 3,
  },
});
