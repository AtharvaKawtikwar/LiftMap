import { Flame, Hash, Timer, TrendingUp, Trophy } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutSessionWithExercises } from '@/types/workout';

type WorkoutStatsProps = {
  session: WorkoutSessionWithExercises;
  streak?: number;
};

export function WorkoutStats({ session, streak = 0 }: WorkoutStatsProps) {
  return (
    <View style={styles.grid}>
      <RecapStat icon={<Timer color={palette.textSecondary} size={22} />} label="Duration" value={`${session.durationMinutes} min`} />
      <RecapStat icon={<Flame color={palette.orange} size={22} />} label="Day streak" value={`${Math.max(streak, 1)}`} />
      <RecapStat icon={<TrendingUp color={palette.green} size={22} />} label="Total kg" value={Math.round(session.totalVolume).toLocaleString()} />
      <RecapStat icon={<Hash color={palette.textSecondary} size={22} />} label="Total sets" value={`${session.totalSets}`} />
      <View style={styles.topLift}>
        <View>
          <Text style={styles.topLiftLabel}>Top Lift</Text>
          <Text style={styles.topLiftName}>{session.topLiftExercise ?? 'No lift yet'}</Text>
        </View>
        <View style={styles.topLiftRight}>
          <Trophy color={palette.orange} size={20} />
          <Text style={styles.topLiftValue}>{session.topLiftWeight || 0} kg</Text>
        </View>
      </View>
    </View>
  );
}

function RecapStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <View style={styles.stat}>
      {icon}
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  stat: {
    alignItems: 'center',
    backgroundColor: palette.background,
    borderRadius: radius.lg,
    flexBasis: '47%',
    flexGrow: 1,
    padding: 16,
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 8,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 3,
  },
  topLift: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
    width: '100%',
  },
  topLiftLabel: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  topLiftName: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 4,
  },
  topLiftRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  topLiftValue: {
    color: palette.orange,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
  },
});
