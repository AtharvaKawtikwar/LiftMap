import { X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { getExercisesByWorkoutType } from '@/lib/exercise-library';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutType } from '@/types/workout';
import type { AddSetTarget } from './AddSetModal';

const muscleGroups = Object.keys(muscleLabels) as MuscleGroup[];

type AddExerciseModalProps = {
  visible: boolean;
  workoutType: WorkoutType;
  onClose: () => void;
  onContinue: (target: AddSetTarget) => void;
};

export function AddExerciseModal({ visible, workoutType, onClose, onContinue }: AddExerciseModalProps) {
  const suggestions = useMemo(() => {
    const scoped = getExercisesByWorkoutType(workoutType);
    return (scoped.length > 0 ? scoped : getExercisesByWorkoutType('push')).slice(0, 8);
  }, [workoutType]);
  const [exerciseName, setExerciseName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>('chest');

  function handleClose() {
    setExerciseName('');
    setMuscleGroup('chest');
    onClose();
  }

  function handleContinue() {
    const nextName = exerciseName.trim();
    if (!nextName) {
      return;
    }

    onContinue({ exerciseName: nextName, muscleGroup });
    setExerciseName('');
    setMuscleGroup('chest');
  }

  return (
    <Modal animationType="slide" onRequestClose={handleClose} transparent visible={visible}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.backdrop}>
        <Pressable style={styles.scrim} onPress={handleClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>Add Exercise</Text>
            <Pressable accessibilityRole="button" onPress={handleClose} style={styles.closeButton}>
              <X color={palette.textSecondary} size={22} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.block}>
              <Text style={styles.label}>Quick add</Text>
              <View style={styles.quickChips}>
                {suggestions.map((exercise) => (
                  <Pressable
                    key={exercise.id}
                    onPress={() => {
                      setExerciseName(exercise.name);
                      setMuscleGroup(exercise.muscleGroup);
                    }}
                    style={({ pressed }) => [styles.quickChip, exerciseName === exercise.name && styles.quickChipActive, pressed && styles.pressed]}>
                    <Text style={[styles.quickChipText, exerciseName === exercise.name && styles.quickChipTextActive]}>{exercise.name}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.block}>
              <Text style={styles.label}>Exercise name</Text>
              <TextInput
                onChangeText={setExerciseName}
                placeholder="Bench Press"
                placeholderTextColor={palette.dim}
                returnKeyType="next"
                style={styles.input}
                value={exerciseName}
              />
            </View>

            <View style={styles.block}>
              <Text style={styles.label}>Muscle group</Text>
              <View style={styles.muscleChips}>
                {muscleGroups.map((group) => (
                  <Pressable key={group} onPress={() => setMuscleGroup(group)} style={[styles.muscleChip, muscleGroup === group && styles.muscleChipActive]}>
                    <Text style={[styles.muscleChipText, muscleGroup === group && styles.muscleChipTextActive]}>{muscleLabels[group]}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>

          <AppButton title="Continue to Add Set" disabled={!exerciseName.trim()} onPress={handleContinue} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    backgroundColor: 'rgba(0,0,0,0.58)',
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    alignSelf: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    gap: spacing.lg,
    maxHeight: '88%',
    maxWidth: 448,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    width: '100%',
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: palette.border,
    borderRadius: radius.pill,
    height: 4,
    marginBottom: -4,
    width: 44,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
  },
  closeButton: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  scrollContent: {
    gap: spacing.lg,
  },
  block: {
    gap: spacing.sm,
  },
  label: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  quickChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickChip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  quickChipActive: {
    backgroundColor: palette.orangeTranslucent,
    borderColor: palette.orange,
  },
  quickChipText: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '700',
  },
  quickChipTextActive: {
    color: palette.orange,
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 54,
    paddingHorizontal: 14,
  },
  muscleChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  muscleChip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  muscleChipActive: {
    backgroundColor: palette.orangeTranslucent,
    borderColor: palette.orange,
  },
  muscleChipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  muscleChipTextActive: {
    color: palette.orange,
  },
  pressed: {
    opacity: 0.78,
  },
});
