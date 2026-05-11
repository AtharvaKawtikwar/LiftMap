import { router } from 'expo-router';
import { ArrowRight, ChevronLeft } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { WorkoutTemplatePreview } from '@/components/workout/WorkoutTemplatePreview';
import { WorkoutTypeSelector } from '@/components/workout/WorkoutTypeSelector';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getDefaultTemplateForWorkoutType } from '@/lib/exercise-library';
import type { WorkoutType } from '@/types/workout';
import { palette, radius, spacing, typefaces } from '@/src/theme';

export default function StartWorkoutScreen() {
  const [selectedWorkoutType, setSelectedWorkoutType] = useState<WorkoutType>('push');
  const [loadingMode, setLoadingMode] = useState<'template' | 'empty' | null>(null);
  const { addExercise, startWorkout } = useWorkout();
  const template = useMemo(() => getDefaultTemplateForWorkoutType(selectedWorkoutType), [selectedWorkoutType]);
  const hasTemplate = template.length > 0;

  async function handleStart(useTemplate: boolean) {
    setLoadingMode(useTemplate ? 'template' : 'empty');
    try {
      const sessionId = await startWorkout(selectedWorkoutType);

      if (useTemplate) {
        for (const exercise of template) {
          await addExercise(sessionId, exercise);
        }
      }

      router.push(`/workout/${sessionId}/log`);
    } catch (error) {
      Alert.alert('Could not start workout', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setLoadingMode(null);
    }
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to dashboard"
          onPress={() => router.push('/(tabs)/dashboard')}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
          <ChevronLeft color={palette.textSecondary} size={26} strokeWidth={2.4} />
        </Pressable>
        <Text style={styles.title}>Start Workout</Text>
      </View>
      <WorkoutTypeSelector selected={selectedWorkoutType} onSelect={setSelectedWorkoutType} />
      <WorkoutTemplatePreview exercises={template} />
      <View style={styles.ctaBlock}>
        {hasTemplate ? (
          <>
            <AppButton
              title="Start with Template"
              icon={<ArrowRight color={palette.text} size={20} strokeWidth={2.5} />}
              iconPosition="right"
              loading={loadingMode === 'template'}
              onPress={() => handleStart(true)}
            />
            <AppButton
              title="Start Empty Workout"
              variant="secondary"
              loading={loadingMode === 'empty'}
              onPress={() => handleStart(false)}
            />
          </>
        ) : (
          <AppButton
            title="Start Workout"
            icon={<ArrowRight color={palette.text} size={20} strokeWidth={2.5} />}
            iconPosition="right"
            loading={loadingMode === 'empty'}
            onPress={() => handleStart(false)}
          />
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: 2,
  },
  backButton: {
    alignItems: 'center',
    borderRadius: radius.pill,
    height: 36,
    justifyContent: 'center',
    marginLeft: -6,
    width: 36,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  ctaBlock: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
});
