import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type WeeklyProgressCardProps = {
  completed: number;
  goal: number;
  onStart: () => void;
  ctaLabel?: string;
};

export function WeeklyProgressCard({ completed, goal, onStart, ctaLabel = 'Start Workout' }: WeeklyProgressCardProps) {
  const safeGoal = Math.max(goal, 1);
  const remaining = Math.max(0, safeGoal - completed);
  const progress = Math.min(completed / safeGoal, 1);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.title}>This Week</Text>
        <Text style={styles.count}>
          {completed}/{safeGoal} workouts
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.progress, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.copy}>
        {remaining > 0 ? `${remaining} more to hit your goal` : 'Goal complete. Every extra session is bonus momentum.'}
      </Text>
      <AppButton title={ctaLabel} onPress={onStart} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  count: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  track: {
    backgroundColor: palette.border,
    borderRadius: radius.pill,
    height: 9,
    overflow: 'hidden',
  },
  progress: {
    backgroundColor: palette.orange,
    borderRadius: radius.pill,
    height: '100%',
  },
  copy: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: -4,
  },
  button: {
    minHeight: 64,
  },
});
