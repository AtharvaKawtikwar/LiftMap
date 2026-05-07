import { Dumbbell, Timer, Trophy } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { StatBlock } from '@/components/common/StatBlock';
import { palette, spacing } from '@/src/theme';
import type { WorkoutSessionWithExercises } from '@/types/workout';

type WorkoutStatsProps = {
  session: WorkoutSessionWithExercises;
};

export function WorkoutStats({ session }: WorkoutStatsProps) {
  return (
    <View style={styles.grid}>
      <StatBlock icon={<Dumbbell color={palette.orange} size={16} />} label="Volume" value={`${Math.round(session.totalVolume).toLocaleString()} kg`} />
      <StatBlock icon={<Timer color={palette.orange} size={16} />} label="Duration" value={`${session.durationMinutes}m`} />
      <StatBlock icon={<Trophy color={palette.green} size={16} />} label="Top Lift" value={`${session.topLiftWeight || 0} kg`} subtext={session.topLiftExercise ?? 'No weighted lift'} />
      <StatBlock label="Sets" value={`${session.totalSets}`} subtext="Clean work logged" />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
