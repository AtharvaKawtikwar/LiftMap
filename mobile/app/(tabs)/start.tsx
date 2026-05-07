import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { WorkoutTemplatePreview } from '@/components/workout/WorkoutTemplatePreview';
import { WorkoutTypeSelector } from '@/components/workout/WorkoutTypeSelector';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getDefaultTemplateForWorkoutType } from '@/lib/exercise-library';
import type { WorkoutType } from '@/types/workout';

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
      <Header
        eyebrow="Start Session"
        title="What are you training today?"
        subtitle="Pick a split, start with a template, or build your own LiftMap."
      />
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
