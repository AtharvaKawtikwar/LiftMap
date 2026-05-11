import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { TemplateExerciseCard } from '@/components/workout/TemplateExerciseCard';
import { palette, typefaces } from '@/src/theme';
import type { WorkoutTemplateExercise } from '@/lib/exercise-library';

type WorkoutTemplatePreviewProps = {
  exercises: WorkoutTemplateExercise[];
};

export function WorkoutTemplatePreview({ exercises }: WorkoutTemplatePreviewProps) {
  if (exercises.length === 0) {
    return null;
  }

  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>Template Preview</Text>
      <View style={styles.list}>
        {exercises.slice(0, 6).map((exercise) => (
          <TemplateExerciseCard key={exercise.exerciseName} exercise={exercise} />
        ))}
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 20,
  },
  list: {
    gap: 8,
  },
});
