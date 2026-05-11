import { Flame, Hash, Timer, TrendingUp } from 'lucide-react-native';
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
});
