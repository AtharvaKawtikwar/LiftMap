import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { WorkoutTemplatePreview } from '@/components/workout/WorkoutTemplatePreview';
import { WorkoutTypeSelector } from '@/components/workout/WorkoutTypeSelector';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getDefaultTemplateForWorkoutType } from '@/lib/exercise-library';
import type { WorkoutType } from '@/types/workout';
import { palette, typefaces } from '@/src/theme';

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
      <View>
        <Text style={styles.title}>Start Workout</Text>
        <Text style={styles.subtitle}>Pick a split, start with a template, or build your own LiftMap.</Text>
      </View>
      <WorkoutTypeSelector selected={selectedWorkoutType} onSelect={setSelectedWorkoutType} />
      <WorkoutTemplatePreview exercises={template} />
      {hasTemplate ? (
        <AppButton title="Start with Template" loading={loadingMode === 'template'} onPress={() => handleStart(true)} />
      ) : null}
      <AppButton
        title="Start Empty Workout"
        variant={hasTemplate ? 'secondary' : 'primary'}
        loading={loadingMode === 'empty'}
        onPress={() => handleStart(false)}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 6,
  },
});
