import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { WorkoutTypeSelector } from '@/components/workout/WorkoutTypeSelector';
import { useWorkout } from '@/contexts/WorkoutContext';
import type { WorkoutType } from '@/types/workout';

export default function StartWorkoutScreen() {
  const [selectedWorkoutType, setSelectedWorkoutType] = useState<WorkoutType>('push');
  const [loading, setLoading] = useState(false);
  const { startWorkout } = useWorkout();

  async function handleStart() {
    setLoading(true);
    try {
      const sessionId = await startWorkout(selectedWorkoutType);
      router.push(`/workout/${sessionId}/log`);
    } catch (error) {
      Alert.alert('Could not start workout', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer>
      <Header eyebrow="Start Session" title="What are you training today?" subtitle="Pick the day. We will keep logging fast." />
      <WorkoutTypeSelector selected={selectedWorkoutType} onSelect={setSelectedWorkoutType} />
      <AppButton title="Start Gym Session" loading={loading} onPress={handleStart} />
    </ScreenContainer>
  );
}
