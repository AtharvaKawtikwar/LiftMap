import { X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { muscleLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup } from '@/types/workout';

export type AddSetTarget = {
  exerciseName: string;
  muscleGroup: MuscleGroup;
};

type AddSetModalProps = {
  visible: boolean;
  target: AddSetTarget | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (input: { reps: number; weight: number }) => Promise<void>;
};

export function AddSetModal({ visible, target, loading, onClose, onSubmit }: AddSetModalProps) {
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('0');

  useEffect(() => {
    if (visible) {
      setReps('10');
      setWeight('0');
    }
  }, [visible, target?.exerciseName]);

  async function handleSubmit() {
    const nextReps = Number(reps);
    const nextWeight = Number(weight);

    await onSubmit({
      reps: Number.isFinite(nextReps) && nextReps > 0 ? nextReps : 10,
      weight: Number.isFinite(nextWeight) && nextWeight >= 0 ? nextWeight : 0,
    });
  }

  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.backdrop}>
        <Pressable style={styles.scrim} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Add Set</Text>
              <Text style={styles.subtitle}>
                {target?.exerciseName ?? 'Exercise'} - {target ? muscleLabels[target.muscleGroup] : 'Muscle'}
              </Text>
            </View>
            <Pressable accessibilityRole="button" onPress={onClose} style={styles.closeButton}>
              <X color={palette.textSecondary} size={22} />
            </Pressable>
          </View>

          <View style={styles.inputRow}>
            <NumberField label="Reps" value={reps} onChangeText={setReps} />
            <NumberField label="Kg" value={weight} onChangeText={setWeight} />
          </View>

          <AppButton title="Add Set" loading={loading} onPress={handleSubmit} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function NumberField({ label, value, onChangeText }: { label: string; value: string; onChangeText: (value: string) => void }) {
  return (
    <View style={styles.numberField}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        keyboardType="numeric"
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor={palette.dim}
        returnKeyType="done"
        selectTextOnFocus
        style={styles.input}
        value={value}
      />
    </View>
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
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 5,
  },
  closeButton: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  numberField: {
    flex: 1,
    gap: 8,
  },
  inputLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 17,
    minHeight: 52,
    paddingHorizontal: 14,
    textAlign: 'center',
  },
});
