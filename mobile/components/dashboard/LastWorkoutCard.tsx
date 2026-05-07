import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises } from '@/types/workout';

type LastWorkoutCardProps = {
  session: WorkoutSessionWithExercises;
};

export function LastWorkoutCard({ session }: LastWorkoutCardProps) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Last Workout</Text>
          <Text style={styles.title}>{workoutTypeLabels[session.workoutType]}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{session.durationMinutes} min</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <MiniStat label="Volume" value={`${Math.round(session.totalVolume).toLocaleString()} kg`} />
        <MiniStat label="Top Lift" value={`${session.topLiftWeight || 0} kg`} subtext={session.topLiftExercise ?? 'No lift yet'} />
      </View>

      <AppButton title="View Recap" variant="secondary" onPress={() => router.push(`/workout/${session.id}/recap`)} />
    </AppCard>
  );
}

function MiniStat({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      {subtext ? <Text style={styles.statSubtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  badge: {
    backgroundColor: palette.greenSoft,
    borderColor: '#166534',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  badgeText: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stat: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    padding: spacing.md,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 5,
  },
  statSubtext: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 11,
    marginTop: 3,
  },
});
