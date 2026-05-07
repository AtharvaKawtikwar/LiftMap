import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { TemplateExerciseCard } from '@/components/workout/TemplateExerciseCard';
import { palette, spacing, typefaces } from '@/src/theme';
import type { WorkoutTemplateExercise } from '@/lib/exercise-library';

type WorkoutTemplatePreviewProps = {
  exercises: WorkoutTemplateExercise[];
};

export function WorkoutTemplatePreview({ exercises }: WorkoutTemplatePreviewProps) {
  return (
    <AppCard style={styles.card}>
      <View>
        <Text style={styles.title}>Suggested Template</Text>
        <Text style={styles.subtitle}>
          {exercises.length > 0 ? 'Start with this plan, then adjust weights as you log.' : 'Custom starts empty so you can build freely.'}
        </Text>
      </View>

      {exercises.length > 0 ? (
        <View style={styles.list}>
          {exercises.map((exercise) => (
            <TemplateExerciseCard key={exercise.exerciseName} exercise={exercise} />
          ))}
        </View>
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  list: {
    gap: spacing.sm,
  },
});
