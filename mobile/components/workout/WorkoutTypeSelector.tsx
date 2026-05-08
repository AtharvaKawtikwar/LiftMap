import { Check, Dumbbell, Flame, HeartPulse, Sparkles, Target, Zap } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { workoutTypeLabels, workoutTypeSubtitles } from '@/lib/constants';
import { palette, radius, shadows, spacing, typefaces } from '@/src/theme';
import type { WorkoutType } from '@/types/workout';

const workoutTypes: { id: WorkoutType; Icon: typeof Dumbbell }[] = [
  { id: 'push', Icon: Dumbbell },
  { id: 'pull', Icon: Flame },
  { id: 'legs', Icon: Zap },
  { id: 'full_body', Icon: Sparkles },
  { id: 'cardio', Icon: HeartPulse },
  { id: 'custom', Icon: Target },
];

type WorkoutTypeSelectorProps = {
  selected: WorkoutType;
  onSelect: (workoutType: WorkoutType) => void;
};

export function WorkoutTypeSelector({ selected, onSelect }: WorkoutTypeSelectorProps) {
  return (
    <View style={styles.grid}>
      {workoutTypes.map(({ id, Icon }) => {
        const active = selected === id;

        return (
          <Pressable key={id} onPress={() => onSelect(id)} style={({ pressed }) => [styles.card, active && styles.cardActive, pressed && styles.pressed]}>
            <View style={styles.iconBox}>
              <Icon color={active ? palette.orange : palette.textSecondary} size={24} strokeWidth={2.4} />
            </View>
            <View style={styles.copy}>
              <Text style={styles.title}>{workoutTypeLabels[id]}</Text>
              <Text style={styles.subtitle}>{workoutTypeSubtitles[id]}</Text>
            </View>
            {active ? (
              <View style={styles.selectedDot}>
                <Check color={palette.text} size={14} strokeWidth={3} />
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
    gap: spacing.sm,
  },
  card: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: 20,
  },
  cardActive: {
    backgroundColor: 'rgba(255,107,53,0.06)',
    borderColor: palette.orange,
    ...shadows.orange,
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
  copy: {
    flex: 1,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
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
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
});
