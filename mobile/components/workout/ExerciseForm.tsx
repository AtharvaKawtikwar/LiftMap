import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { SuggestedExerciseChips, type SuggestedExerciseChipItem } from '@/components/workout/SuggestedExerciseChips';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutType } from '@/types/workout';

const muscleGroups = Object.keys(muscleLabels) as MuscleGroup[];

const quickExercisePresets: SuggestedExerciseChipItem[] = [
  { id: 'bench-press', name: 'Bench Press', muscleGroup: 'chest', defaultSets: 3, defaultReps: 10, workoutTypes: ['push', 'full_body'] },
  { id: 'incline-db-press', name: 'Incline DB Press', muscleGroup: 'chest', defaultSets: 3, defaultReps: 10, workoutTypes: ['push'] },
  { id: 'shoulder-press', name: 'Shoulder Press', muscleGroup: 'shoulders', defaultSets: 3, defaultReps: 10, workoutTypes: ['push', 'full_body'] },
  { id: 'lateral-raise', name: 'Lateral Raise', muscleGroup: 'shoulders', defaultSets: 3, defaultReps: 12, workoutTypes: ['push'] },
  { id: 'triceps-pushdown', name: 'Triceps Pushdown', muscleGroup: 'triceps', defaultSets: 3, defaultReps: 12, workoutTypes: ['push'] },
  { id: 'lat-pulldown', name: 'Lat Pulldown', muscleGroup: 'back', defaultSets: 3, defaultReps: 10, workoutTypes: ['pull', 'full_body'] },
  { id: 'seated-row', name: 'Seated Row', muscleGroup: 'back', defaultSets: 3, defaultReps: 10, workoutTypes: ['pull'] },
  { id: 'dumbbell-row', name: 'Dumbbell Row', muscleGroup: 'back', defaultSets: 3, defaultReps: 10, workoutTypes: ['pull'] },
  { id: 'bicep-curl', name: 'Bicep Curl', muscleGroup: 'biceps', defaultSets: 3, defaultReps: 12, workoutTypes: ['pull'] },
  { id: 'hammer-curl', name: 'Hammer Curl', muscleGroup: 'biceps', defaultSets: 3, defaultReps: 12, workoutTypes: ['pull'] },
  { id: 'squat', name: 'Squat', muscleGroup: 'quads', defaultSets: 3, defaultReps: 10, workoutTypes: ['legs', 'full_body'] },
  { id: 'leg-press', name: 'Leg Press', muscleGroup: 'quads', defaultSets: 3, defaultReps: 10, workoutTypes: ['legs'] },
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', muscleGroup: 'hamstrings', defaultSets: 3, defaultReps: 10, workoutTypes: ['legs', 'full_body'] },
  { id: 'leg-curl', name: 'Leg Curl', muscleGroup: 'hamstrings', defaultSets: 3, defaultReps: 12, workoutTypes: ['legs'] },
  { id: 'calf-raise', name: 'Calf Raise', muscleGroup: 'calves', defaultSets: 3, defaultReps: 12, workoutTypes: ['legs', 'cardio'] },
  { id: 'plank', name: 'Plank', muscleGroup: 'abs', defaultSets: 3, defaultReps: 45, workoutTypes: ['full_body', 'custom'] },
];

type ExerciseFormProps = {
  workoutType?: WorkoutType;
  onAdd: (input: { exerciseName: string; muscleGroup: MuscleGroup; sets: number; reps: number; weight: number }) => Promise<void>;
};

export function ExerciseForm({ workoutType, onAdd }: ExerciseFormProps) {
  const [exerciseName, setExerciseName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>('chest');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('0');
  const [busy, setBusy] = useState(false);
  const quickExercises =
    workoutType && workoutType !== 'custom'
      ? quickExercisePresets.filter((exercise) => exercise.workoutTypes?.includes(workoutType)).slice(0, 8)
      : quickExercisePresets.slice(0, 8);

  function handleSuggestedExercise(exercise: SuggestedExerciseChipItem) {
    setExerciseName(exercise.name);
    setMuscleGroup(exercise.muscleGroup);
    setSets(String(exercise.defaultSets));
    setReps(String(exercise.defaultReps));
    setWeight((current) => current || '0');
  }

  async function handleAdd() {
    if (!exerciseName.trim()) {
      Alert.alert('Add an exercise name', 'Example: Bench Press, Squat, Lat Pulldown.');
      return;
    }

    const nextSets = Number(sets);
    const nextReps = Number(reps);
    const nextWeight = Number(weight);

    if (!nextSets || !nextReps || nextSets < 1 || nextReps < 1 || nextWeight < 0) {
      Alert.alert('Check the numbers', 'Sets and reps should be at least 1. Weight can be 0 for bodyweight work.');
      return;
    }

    setBusy(true);
    try {
      await onAdd({
        exerciseName: exerciseName.trim(),
        muscleGroup,
        sets: nextSets,
        reps: nextReps,
        weight: nextWeight,
      });
      setExerciseName('');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.form}>
      <Text style={styles.title}>Add Exercise</Text>
      <SuggestedExerciseChips exercises={quickExercises.length > 0 ? quickExercises : quickExercisePresets.slice(0, 8)} onSelect={handleSuggestedExercise} />
      <TextInput
        onChangeText={setExerciseName}
        placeholder="Exercise name"
        placeholderTextColor={palette.dim}
        returnKeyType="next"
        style={styles.input}
        value={exerciseName}
      />
      <View style={styles.chips}>
        {muscleGroups.map((group) => (
          <Pressable key={group} onPress={() => setMuscleGroup(group)} style={[styles.chip, muscleGroup === group && styles.chipActive]}>
            <Text style={[styles.chipText, muscleGroup === group && styles.chipActiveText]}>{muscleLabels[group]}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.numberRow}>
        <NumberInput label="Sets" value={sets} onChangeText={setSets} />
        <NumberInput label="Reps" value={reps} onChangeText={setReps} />
        <NumberInput label="Kg" value={weight} onChangeText={setWeight} />
      </View>
      <AppButton title="Add Exercise" loading={busy} onPress={handleAdd} />
    </View>
  );
}

function NumberInput({ label, value, onChangeText }: { label: string; value: string; onChangeText: (value: string) => void }) {
  return (
    <View style={styles.numberInputWrap}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        keyboardType="numeric"
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor={palette.dim}
        returnKeyType="done"
        selectTextOnFocus
        style={styles.numberInput}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 16,
    padding: spacing.lg,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
  },
  chipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  chipActiveText: {
    color: palette.orange,
  },
  numberRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  numberInputWrap: {
    flex: 1,
    gap: 6,
  },
  inputLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  numberInput: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 14,
  },
});
