import { LinearGradient } from 'expo-linear-gradient';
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
  const progress = Math.min(completed / safeGoal, 1);

  return (
    <LinearGradient colors={['#21140C', palette.card]} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>Weekly Goal</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>{completed >= safeGoal ? 'Locked in' : 'Streak check'}</Text>
        </View>
      </View>
      <Text style={styles.score}>
        {completed} / {safeGoal}
      </Text>
      <Text style={styles.description}>
        {completed >= safeGoal ? 'Goal complete. Every extra session is bonus momentum.' : 'One more workout keeps your streak alive.'}
      </Text>
      <View style={styles.track}>
        <View style={[styles.progress, { width: `${progress * 100}%` }]} />
      </View>
      <AppButton title={ctaLabel} onPress={onStart} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: '#3b2618',
    borderRadius: radius.xl,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  pill: {
    backgroundColor: palette.greenSoft,
    borderColor: '#166534',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pillText: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
  },
  score: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 54,
    fontWeight: '900',
    letterSpacing: -2,
  },
  description: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 20,
  },
  track: {
    backgroundColor: '#2a211c',
    borderRadius: 999,
    height: 8,
    overflow: 'hidden',
  },
  progress: {
    backgroundColor: palette.orange,
    borderRadius: 999,
    height: '100%',
  },
});
