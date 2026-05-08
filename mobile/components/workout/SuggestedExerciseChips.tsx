import { Pressable, StyleSheet, Text, View } from 'react-native';

import { muscleLabels } from '@/lib/constants';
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
            <Text style={styles.meta}>{muscleLabels[exercise.muscleGroup]}</Text>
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
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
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
    paddingHorizontal: 12,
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
    fontWeight: '900',
  },
  meta: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
});
