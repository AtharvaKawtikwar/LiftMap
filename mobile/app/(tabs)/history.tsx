import { router } from 'expo-router';
import { Calendar, Hash, Image as ImageIcon, Timer, TrendingUp } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getSuggestedNextWorkout } from '@/lib/calculations';
import { workoutTypeLabels } from '@/lib/constants';
import { formatShortDate } from '@/lib/date';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises, WorkoutType } from '@/types/workout';

type Filter = 'all' | WorkoutType;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'push', label: 'Push' },
  { id: 'pull', label: 'Pull' },
  { id: 'legs', label: 'Legs' },
];

export default function HistoryScreen() {
  const { completedSessions, loadCompletedSessions } = useWorkout();
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    loadCompletedSessions().catch((error) => Alert.alert('Could not load history', error.message));
  }, [loadCompletedSessions]);

  const filtered = completedSessions.filter((session) => filter === 'all' || session.workoutType === filter);
  const nextWorkout = getSuggestedNextWorkout(completedSessions[0]?.workoutType);

  return (
    <ScreenContainer>
      <Text style={styles.title}>History</Text>

      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable key={item.id} onPress={() => setFilter(item.id)} style={[styles.chip, filter === item.id && styles.chipActive]}>
            <Text style={[styles.chipText, filter === item.id && styles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      {filtered.length > 0 ? (
        <View style={styles.list}>
          {filtered.map((session) => (
            <HistoryCard key={session.id} session={session} />
          ))}
        </View>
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
    <Pressable onPress={() => router.push(`/workout/${session.id}/recap`)} style={({ pressed }) => pressed && styles.pressed}>
      <AppCard style={styles.historyCard}>
        <View style={styles.historyTop}>
          <View style={styles.historyCopy}>
            <Text style={styles.workoutTitle}>{workoutTypeLabels[session.workoutType]}</Text>
            <View style={styles.dateRow}>
              <Calendar color={palette.textSecondary} size={15} />
              <Text style={styles.meta}>{formatShortDate(session.endedAt ?? session.startedAt)}</Text>
            </View>
          </View>
          {session.shareCardUrl ? (
            <Image source={{ uri: session.shareCardUrl }} style={styles.thumbnail} />
          ) : (
            <View style={styles.thumbnailPlaceholder}>
              <ImageIcon color={palette.textSecondary} size={20} />
            </View>
          )}
        </View>

        <View style={styles.historyStats}>
          <MiniStat icon={<Timer color={palette.textSecondary} size={16} />} value={`${session.durationMinutes} min`} />
          <MiniStat icon={<TrendingUp color={palette.green} size={16} />} value={`${Math.round(session.totalVolume).toLocaleString()}`} />
          <MiniStat icon={<Hash color={palette.textSecondary} size={16} />} value={`${session.totalSets}`} />
        </View>

        <View style={styles.topLiftRow}>
          <Text style={styles.topLiftLabel}>Top: {session.topLiftExercise ?? 'No lift yet'}</Text>
          <Text style={styles.topLiftValue}>{session.topLiftWeight || 0} kg</Text>
        </View>
      </AppCard>
    </Pressable>
  );
}

function MiniStat({ icon, value }: { icon: ReactNode; value: string }) {
  return (
    <View style={styles.miniStat}>
      {icon}
      <Text style={styles.miniValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  chipActive: {
    backgroundColor: palette.orange,
  },
  chipText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '700',
  },
  chipTextActive: {
    color: palette.text,
  },
  list: {
    gap: spacing.md,
  },
  historyCard: {
    gap: spacing.md,
    padding: 20,
  },
  historyTop: {
    alignItems: 'flex-start',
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
    fontSize: 19,
    fontWeight: '700',
  },
  dateRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
    marginTop: 6,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  thumbnail: {
    backgroundColor: palette.surface,
    borderRadius: radius.md,
    height: 74,
    width: 46,
  },
  thumbnailPlaceholder: {
    alignItems: 'center',
    backgroundColor: palette.border,
    borderRadius: radius.md,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  historyStats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  miniStat: {
    alignItems: 'center',
    backgroundColor: palette.background,
    borderRadius: radius.md,
    flex: 1,
    padding: 11,
  },
  miniValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  topLiftRow: {
    alignItems: 'center',
    borderTopColor: palette.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
  },
  topLiftLabel: {
    color: palette.textSecondary,
    flex: 1,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  topLiftValue: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
