import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { workoutTypeLabels } from '@/lib/constants';
import { formatShortDate } from '@/lib/date';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises } from '@/types/workout';

type RecentWorkoutCardProps = {
  session: WorkoutSessionWithExercises;
  onPress?: () => void;
};

export function RecentWorkoutCard({ session, onPress }: RecentWorkoutCardProps) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.left}>
          <Text style={styles.title}>{workoutTypeLabels[session.workoutType]}</Text>
          <Text style={styles.meta}>
            {formatShortDate(session.endedAt ?? session.startedAt)} • {session.durationMinutes} min
          </Text>
        </View>
        <View style={styles.right}>
          <Text style={styles.volume}>{Math.round(session.totalVolume).toLocaleString()} kg</Text>
          <Text style={styles.sets}>{session.totalSets} sets</Text>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  left: {
    flex: 1,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '900',
  },
  meta: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    marginTop: 4,
  },
  right: {
    alignItems: 'flex-end',
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  volume: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '900',
  },
  sets: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    marginTop: 2,
  },
});
