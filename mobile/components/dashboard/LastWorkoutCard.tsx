import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises } from '@/types/workout';

type LastWorkoutCardProps = {
  session: WorkoutSessionWithExercises;
};

export function LastWorkoutCard({ session }: LastWorkoutCardProps) {
  return (
    <Pressable onPress={() => router.push(`/workout/${session.id}/recap`)}>
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{workoutTypeLabels[session.workoutType]}</Text>
            <Text style={styles.meta}>{session.topLiftExercise ? `Top: ${session.topLiftExercise}` : 'Last finished session'}</Text>
          </View>
          <View style={styles.right}>
            <Text style={styles.duration}>{session.durationMinutes} min</Text>
            <Text style={styles.sets}>{session.totalSets} sets</Text>
          </View>
        </View>
        <View style={styles.progressRow}>
          <View style={styles.track}>
            <View style={styles.progress} />
          </View>
          <Text style={styles.volume}>{Math.round(session.totalVolume).toLocaleString()} kg</Text>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: 20,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
    fontWeight: '700',
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  right: {
    alignItems: 'flex-end',
  },
  duration: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  sets: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 3,
  },
  progressRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  track: {
    backgroundColor: palette.border,
    borderRadius: radius.pill,
    flex: 1,
    height: 8,
    overflow: 'hidden',
  },
  progress: {
    backgroundColor: palette.green,
    borderRadius: radius.pill,
    height: '100%',
    width: '100%',
  },
  volume: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
});
