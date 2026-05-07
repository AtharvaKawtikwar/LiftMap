import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { SuggestedExerciseChips, type SuggestedExerciseChipItem } from '@/components/workout/SuggestedExerciseChips';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup, WorkoutType } from '@/types/workout';

const muscleGroups = Object.keys(muscleLabels) as MuscleGroup[];

const quickExercisePresets: SuggestedExerciseChipItem[] = [
  { id: 'bench-press', name: 'Bench Press', muscleGroup: 'chest', defaultSets: 3, defaultReps: 10 },
  { id: 'incline-db-press', name: 'Incline DB Press', muscleGroup: 'chest', defaultSets: 3, defaultReps: 10 },
  { id: 'shoulder-press', name: 'Shoulder Press', muscleGroup: 'shoulders', defaultSets: 3, defaultReps: 10 },
  { id: 'lateral-raise', name: 'Lateral Raise', muscleGroup: 'shoulders', defaultSets: 3, defaultReps: 12 },
  { id: 'triceps-pushdown', name: 'Triceps Pushdown', muscleGroup: 'triceps', defaultSets: 3, defaultReps: 12 },
  { id: 'lat-pulldown', name: 'Lat Pulldown', muscleGroup: 'back', defaultSets: 3, defaultReps: 10 },
  { id: 'seated-row', name: 'Seated Row', muscleGroup: 'back', defaultSets: 3, defaultReps: 10 },
  { id: 'dumbbell-row', name: 'Dumbbell Row', muscleGroup: 'back', defaultSets: 3, defaultReps: 10 },
  { id: 'bicep-curl', name: 'Bicep Curl', muscleGroup: 'biceps', defaultSets: 3, defaultReps: 12 },
  { id: 'hammer-curl', name: 'Hammer Curl', muscleGroup: 'biceps', defaultSets: 3, defaultReps: 12 },
  { id: 'squat', name: 'Squat', muscleGroup: 'quads', defaultSets: 3, defaultReps: 10 },
  { id: 'leg-press', name: 'Leg Press', muscleGroup: 'quads', defaultSets: 3, defaultReps: 10 },
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', muscleGroup: 'hamstrings', defaultSets: 3, defaultReps: 10 },
  { id: 'leg-curl', name: 'Leg Curl', muscleGroup: 'hamstrings', defaultSets: 3, defaultReps: 12 },
  { id: 'calf-raise', name: 'Calf Raise', muscleGroup: 'calves', defaultSets: 3, defaultReps: 12 },
  { id: 'plank', name: 'Plank', muscleGroup: 'abs', defaultSets: 3, defaultReps: 45 },
];

type ExerciseFormProps = {
  workoutType?: WorkoutType;
  onAdd: (input: { exerciseName: string; muscleGroup: MuscleGroup; sets: number; reps: number; weight: number }) => Promise<void>;
};

export function ExerciseForm({ onAdd }: ExerciseFormProps) {
  const [exerciseName, setExerciseName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>('chest');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('0');
  const [busy, setBusy] = useState(false);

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
      <SuggestedExerciseChips exercises={quickExercisePresets} onSelect={handleSuggestedExercise} />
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
    gap: spacing.md,
  },
  input: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    minHeight: 56,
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
    backgroundColor: palette.orange,
    borderColor: palette.orange,
  },
  chipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
  chipActiveText: {
    color: palette.text,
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
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  numberInput: {
    backgroundColor: palette.card,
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
