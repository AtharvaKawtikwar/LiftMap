import { Dumbbell } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { WorkoutType } from '@/types/workout';

const suggestedSubtitles: Record<WorkoutType, string> = {
  push: 'Chest, Shoulders, Triceps',
  pull: 'Back, Biceps',
  legs: 'Quads, Hamstrings, Glutes',
  full_body: 'Total Body',
  cardio: 'Endurance',
  custom: 'Your Choice',
};

type SuggestedWorkoutCardProps = {
  workoutType: WorkoutType;
  onPress: () => void;
};

export function SuggestedWorkoutCard({ workoutType, onPress }: SuggestedWorkoutCardProps) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View>
          <Text style={styles.title}>{workoutTypeLabels[workoutType]}</Text>
          <Text style={styles.subtitle}>{suggestedSubtitles[workoutType]}</Text>
        </View>
        <View style={styles.icon}>
          <Dumbbell color={palette.orange} size={20} />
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
    padding: 20,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
    fontWeight: '700',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 4,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: palette.surfaceWarm,
    borderRadius: radius.pill,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
});
