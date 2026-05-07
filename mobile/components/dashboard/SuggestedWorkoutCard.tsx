import { ArrowRight } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { workoutTypeLabels, workoutTypeSubtitles } from '@/lib/constants';
import { palette, spacing, typefaces } from '@/src/theme';
import type { WorkoutType } from '@/types/workout';

type SuggestedWorkoutCardProps = {
  workoutType: WorkoutType;
  onPress: () => void;
};

export function SuggestedWorkoutCard({ workoutType, onPress }: SuggestedWorkoutCardProps) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View>
          <Text style={styles.eyebrow}>Suggested Next</Text>
          <Text style={styles.title}>{workoutTypeLabels[workoutType]}</Text>
          <Text style={styles.subtitle}>{workoutTypeSubtitles[workoutType]}</Text>
        </View>
        <View style={styles.icon}>
          <ArrowRight color={palette.text} size={20} />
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
    fontSize: 21,
    fontWeight: '900',
    marginTop: 4,
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 4,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: 999,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
});
