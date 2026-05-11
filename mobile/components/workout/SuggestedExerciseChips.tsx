import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutType } from '@/types/workout';

export type SuggestedExerciseChipItem = {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  defaultSets: number;
  defaultReps: number;
  workoutTypes?: WorkoutType[];
};

type SuggestedExerciseChipsProps = {
  exercises: SuggestedExerciseChipItem[];
  onSelect: (exercise: SuggestedExerciseChipItem) => void;
};

export function SuggestedExerciseChips({ exercises, onSelect }: SuggestedExerciseChipsProps) {
  if (exercises.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Quick add exercises</Text>
      <View style={styles.chips}>
        {exercises.map((exercise) => (
          <Pressable key={exercise.id} onPress={() => onSelect(exercise)} style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}>
            <Text style={styles.name}>{exercise.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  label: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipPressed: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
});
