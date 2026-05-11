import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';
import type { WorkoutType } from '@/types/workout';

const workoutTypes: { id: WorkoutType; name: string; muscles: string; emoji: string }[] = [
  { id: 'push', name: 'Push', muscles: 'Chest, Shoulders, Triceps', emoji: '💪' },
  { id: 'pull', name: 'Pull', muscles: 'Back, Biceps', emoji: '🔥' },
  { id: 'legs', name: 'Legs', muscles: 'Quads, Hamstrings, Glutes', emoji: '⚡' },
  { id: 'full_body', name: 'Full Body', muscles: 'Total Body', emoji: '✨' },
  { id: 'cardio', name: 'Cardio', muscles: 'Endurance', emoji: '🏃' },
  { id: 'custom', name: 'Custom', muscles: 'Your Choice', emoji: '🎯' },
];

type WorkoutTypeSelectorProps = {
  selected: WorkoutType;
  onSelect: (workoutType: WorkoutType) => void;
};

export function WorkoutTypeSelector({ selected, onSelect }: WorkoutTypeSelectorProps) {
  return (
    <View style={styles.grid}>
      {workoutTypes.map(({ id, name, muscles, emoji }) => {
        const active = selected === id;

        return (
          <Pressable key={id} onPress={() => onSelect(id)} style={({ pressed }) => [styles.card, active && styles.cardActive, pressed && styles.pressed]}>
            <View style={styles.iconBox}>
              <Text style={styles.emoji}>{emoji}</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.title}>{name}</Text>
              <Text style={styles.subtitle}>{muscles}</Text>
            </View>
            {active ? (
              <View style={styles.selectedDot}>
                <View style={styles.selectedDotInner} />
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 12,
  },
  card: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 16,
    padding: 20,
  },
  cardActive: {
    backgroundColor: palette.orangeTranslucent,
    borderColor: palette.orange,
  },
  pressed: {
    opacity: 0.85,
  },
  iconBox: {
    alignItems: 'center',
    backgroundColor: palette.border,
    borderRadius: radius.md,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  emoji: {
    fontSize: 24,
    lineHeight: 30,
  },
  copy: {
    flex: 1,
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
    lineHeight: 19,
    marginTop: 4,
  },
  selectedDot: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: radius.pill,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  selectedDotInner: {
    backgroundColor: palette.text,
    borderRadius: radius.pill,
    height: 8,
    width: 8,
  },
});
