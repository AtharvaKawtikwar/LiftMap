import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { StatBlock } from '@/components/common/StatBlock';
import { Header } from '@/components/layout/Header';
import { useWorkout } from '@/contexts/WorkoutContext';
import { countWorkoutsThisMonth, getSuggestedNextWorkout } from '@/lib/calculations';
import { formatShortDate } from '@/lib/date';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises, WorkoutType } from '@/types/workout';

type Filter = 'all' | WorkoutType;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'push', label: 'Push' },
  { id: 'pull', label: 'Pull' },
  { id: 'legs', label: 'Legs' },
  { id: 'cardio', label: 'Cardio' },
];

export default function HistoryScreen() {
  const { completedSessions, loadCompletedSessions } = useWorkout();
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    loadCompletedSessions().catch((error) => Alert.alert('Could not load history', error.message));
  }, [loadCompletedSessions]);

  const filtered = completedSessions.filter((session) => filter === 'all' || session.workoutType === filter);
  const visitsThisMonth = countWorkoutsThisMonth(completedSessions);
  const monthlyVolume = completedSessions.reduce((total, session) => total + session.totalVolume, 0);
  const nextWorkout = getSuggestedNextWorkout(completedSessions[0]?.workoutType);

  return (
    <ScreenContainer>
      <Header eyebrow="History" title="Your work log" subtitle="Every finished session becomes evidence." />

      <View style={styles.grid}>
        <StatBlock label="Visits" value={`${visitsThisMonth}`} subtext="This month" />
        <StatBlock label="Volume" value={`${Math.round(monthlyVolume).toLocaleString()}`} subtext="kg this month" />
      </View>

      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable key={item.id} onPress={() => setFilter(item.id)} style={[styles.chip, filter === item.id && styles.chipActive]}>
            <Text style={[styles.chipText, filter === item.id && styles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((session) => <HistoryCard key={session.id} session={session} />)
      ) : (
        <EmptyState
          title="No workouts here yet"
          description={`Your next best move is ${workoutTypeLabels[nextWorkout]}. Finish it and it lands here.`}
          ctaLabel="Start Workout"
          onPress={() => router.push('/(tabs)/start')}
        />
      )}
    </ScreenContainer>
  );
}

function HistoryCard({ session }: { session: WorkoutSessionWithExercises }) {
  return (
    <AppCard style={styles.historyCard}>
      <View style={styles.historyTop}>
        <View style={styles.historyCopy}>
          <Text style={styles.workoutTitle}>{workoutTypeLabels[session.workoutType]}</Text>
          <Text style={styles.meta}>
            {formatShortDate(session.endedAt ?? session.startedAt)} • {session.durationMinutes} min
          </Text>
        </View>
        {session.shareCardUrl ? <Image source={{ uri: session.shareCardUrl }} style={styles.thumbnail} /> : null}
      </View>
      <View style={styles.historyStats}>
        <MiniStat label="Volume" value={`${Math.round(session.totalVolume).toLocaleString()} kg`} />
        <MiniStat label="Sets" value={`${session.totalSets}`} />
        <MiniStat label="Top Lift" value={`${session.topLiftWeight || 0} kg`} />
      </View>
      <AppButton title="View Recap" variant="secondary" onPress={() => router.push(`/workout/${session.id}/recap`)} />
    </AppCard>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.miniStat}>
      <Text style={styles.miniLabel}>{label}</Text>
      <Text style={styles.miniValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9,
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
  chipTextActive: {
    color: palette.text,
  },
  historyCard: {
    gap: spacing.md,
  },
  historyTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  historyCopy: {
    flex: 1,
  },
  workoutTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '900',
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  thumbnail: {
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    height: 74,
    width: 42,
  },
  historyStats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  miniStat: {
    flex: 1,
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    padding: 10,
  },
  miniLabel: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  miniValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
  },
});
