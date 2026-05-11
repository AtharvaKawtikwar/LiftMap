import { StyleSheet, Text, View } from 'react-native';

import { ActiveExerciseCard, type ExerciseGroup } from '@/components/workout/ActiveExerciseCard';
import { palette, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutExercise } from '@/types/workout';

type ExerciseListProps = {
  exercises: WorkoutExercise[];
  onAddSet: (group: ExerciseGroup) => void;
  onDeleteGroup: (group: ExerciseGroup) => void;
  deletingGroupKey?: string | null;
};

export function ExerciseList({ exercises, onAddSet, onDeleteGroup, deletingGroupKey }: ExerciseListProps) {
  const groups = groupWorkoutExercises(exercises);

  if (groups.length === 0) {
    return (
      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>No exercises added yet</Text>
        <Text style={styles.emptyText}>Tap Add Exercise to start building this workout.</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {groups.map((group) => (
        <ActiveExerciseCard
          key={group.key}
          group={group}
          deleting={deletingGroupKey === group.key}
          onAddSet={onAddSet}
          onDelete={onDeleteGroup}
        />
      ))}
    </View>
  );
}

export function groupWorkoutExercises(exercises: WorkoutExercise[]): ExerciseGroup[] {
  const grouped = new Map<string, ExerciseGroup>();

  exercises.forEach((exercise) => {
    const key = `${exercise.exerciseName.trim().toLowerCase()}-${exercise.muscleGroup}`;
    const current = grouped.get(key);

    if (current) {
      current.entries.push(exercise);
      current.totalVolume += exercise.volume;
      current.totalSets += exercise.sets;
      current.topWeight = Math.max(current.topWeight, exercise.weight);
      return;
    }

    grouped.set(key, {
      key,
      exerciseName: exercise.exerciseName,
      muscleGroup: exercise.muscleGroup as MuscleGroup,
      entries: [exercise],
      totalVolume: exercise.volume,
      totalSets: exercise.sets,
      topWeight: exercise.weight,
    });
  });

  return Array.from(grouped.values());
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  emptyCard: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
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
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
});
