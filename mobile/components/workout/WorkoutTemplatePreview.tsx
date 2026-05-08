import { Dumbbell } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { TemplateExerciseCard } from '@/components/workout/TemplateExerciseCard';
import { palette, spacing, typefaces } from '@/src/theme';
import type { WorkoutTemplateExercise } from '@/lib/exercise-library';

type WorkoutTemplatePreviewProps = {
  exercises: WorkoutTemplateExercise[];
};

export function WorkoutTemplatePreview({ exercises }: WorkoutTemplatePreviewProps) {
  if (exercises.length === 0) {
    return (
      <AppCard style={styles.card}>
        <Text style={styles.title}>Template Preview</Text>
        <Text style={styles.subtitle}>Custom starts empty so you can build freely.</Text>
      </AppCard>
    );
  }

  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>Template Preview</Text>
      <View style={styles.list}>
        {exercises.slice(0, 6).map((exercise) => (
          <TemplateExerciseCard key={exercise.exerciseName} exercise={exercise} />
        ))}
      </View>
      <View style={styles.footerRow}>
        <Dumbbell color={palette.textSecondary} size={16} />
        <Text style={styles.footerText}>Weights start at 0 kg so you can log fast.</Text>
      </View>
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
    gap: spacing.sm,
  },
  footerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  footerText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
});
