import { Dumbbell } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { palette, spacing, typefaces } from '@/src/theme';
import type { WorkoutTemplateExercise } from '@/lib/exercise-library';

type TemplateExerciseCardProps = {
  exercise: WorkoutTemplateExercise;
};

export function TemplateExerciseCard({ exercise }: TemplateExerciseCardProps) {
  return (
    <View style={styles.row}>
      <Dumbbell color={palette.textSecondary} size={16} />
      <View style={styles.copy}>
        <Text style={styles.name}>{exercise.exerciseName}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: 3,
  },
  copy: {
    flex: 1,
  },
  name: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '600',
  },
});
