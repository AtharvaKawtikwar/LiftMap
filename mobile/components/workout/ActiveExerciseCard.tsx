import { Plus, X } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutExercise } from '@/types/workout';

export type ExerciseGroup = {
  key: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  entries: WorkoutExercise[];
  totalVolume: number;
  totalSets: number;
  topWeight: number;
};

type ActiveExerciseCardProps = {
  group: ExerciseGroup;
  onAddSet: (group: ExerciseGroup) => void;
  onDelete: (group: ExerciseGroup) => void;
  deleting?: boolean;
};

export function ActiveExerciseCard({ group, onAddSet, onDelete, deleting }: ActiveExerciseCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Text style={styles.name}>{group.exerciseName}</Text>
          <Text style={styles.muscle}>{muscleLabels[group.muscleGroup]}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${group.exerciseName}`}
          disabled={deleting}
          onPress={() => onDelete(group)}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed, deleting && styles.disabled]}>
          <X color={palette.red} size={20} strokeWidth={2.4} />
        </Pressable>
      </View>

      {group.entries.length > 0 ? (
        <View style={styles.sets}>
          {group.entries.map((entry, index) => {
            return (
              <View key={entry.id} style={styles.setRow}>
                <Text style={styles.setLabel}>{entry.sets > 1 ? `${entry.sets} sets` : `Set ${index + 1}`}</Text>
                <Text style={styles.setMiddle}>{entry.reps} reps</Text>
                <Text style={styles.setWeight}>{entry.weight} kg</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      <Pressable accessibilityRole="button" onPress={() => onAddSet(group)} style={({ pressed }) => [styles.addSetButton, pressed && styles.pressed]}>
        <Plus color={palette.text} size={17} strokeWidth={2.4} />
        <Text style={styles.addSetText}>Add Set</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.md,
    padding: 20,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerCopy: {
    flex: 1,
  },
  deleteButton: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    marginRight: -6,
    marginTop: -4,
    width: 34,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
    fontWeight: '700',
  },
  muscle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 5,
  },
  sets: {
    gap: 10,
  },
  setRow: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  setLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    width: 66,
  },
  setMiddle: {
    color: palette.text,
    flex: 1,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  setWeight: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'right',
  },
  addSetButton: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 48,
  },
  addSetText: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.45,
  },
});
