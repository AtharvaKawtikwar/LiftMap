import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { workoutTypeLabels, workoutTypeSubtitles } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutType } from '@/types/workout';

const workoutTypes: WorkoutType[] = ['push', 'pull', 'legs', 'full_body', 'cardio', 'custom'];

type WorkoutTypeSelectorProps = {
  selected: WorkoutType;
  onSelect: (workoutType: WorkoutType) => void;
};

export function WorkoutTypeSelector({ selected, onSelect }: WorkoutTypeSelectorProps) {
  return (
    <View style={styles.grid}>
      {workoutTypes.map((workoutType) => {
        const active = selected === workoutType;

        return (
          <Pressable key={workoutType} onPress={() => onSelect(workoutType)} style={[styles.card, active && styles.cardActive]}>
            <Text style={[styles.title, active && styles.activeText]}>{workoutTypeLabels[workoutType]}</Text>
            <Text style={styles.subtitle}>{workoutTypeSubtitles[workoutType]}</Text>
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
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  cardActive: {
    backgroundColor: palette.surfaceWarm,
    borderColor: palette.orange,
    borderWidth: 2,
    ...(Platform.OS === 'web'
      ? { boxShadow: '0 18px 34px rgba(249, 115, 22, 0.22)' }
      : {
          shadowColor: palette.orange,
          shadowOpacity: 0.32,
          shadowRadius: 20,
        }),
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 21,
    fontWeight: '900',
  },
  activeText: {
    color: palette.orange,
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
});
