import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Header } from '@/components/layout/Header';
import { ExerciseForm } from '@/components/workout/ExerciseForm';
import { ExerciseList } from '@/components/workout/ExerciseList';
import { LiveLiftMapPreview } from '@/components/workout/LiveLiftMapPreview';
import { WorkoutSummaryBar } from '@/components/workout/WorkoutSummaryBar';
import { WorkoutTimer } from '@/components/workout/WorkoutTimer';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateTotalSets, calculateTotalVolume } from '@/lib/calculations';
import { workoutTypeLabels } from '@/lib/constants';

export default function WorkoutLogScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { addExercise, finishWorkout, getSession } = useWorkout();
  const [finishing, setFinishing] = useState(false);
  const session = getSession(sessionId);
  const totalVolume = useMemo(() => calculateTotalVolume(session?.exercises ?? []), [session?.exercises]);
  const totalSets = useMemo(() => calculateTotalSets(session?.exercises ?? []), [session?.exercises]);

  async function handleFinish() {
    if (!session) {
      return;
    }

    if (session.exercises.length === 0) {
      Alert.alert('No exercises logged', 'Add at least one exercise so your recap has something real to celebrate.');
      return;
    }

    setFinishing(true);
    try {
      await finishWorkout(session.id);
      router.replace(`/workout/${session.id}/recap`);
    } catch (error) {
      Alert.alert('Could not finish workout', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setFinishing(false);
    }
  }

  if (!session) {
    return (
      <ScreenContainer>
        <EmptyState
          title="Workout not found"
          description="This can happen after a refresh before the active session is restored. Start a new gym session to continue."
          ctaLabel="Start Workout"
          onPress={() => router.replace('/(tabs)/start')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Header
        eyebrow="Active Workout"
        title={workoutTypeLabels[session.workoutType]}
        subtitle="Log fast. Finish strong. The recap comes after."
        right={<WorkoutTimer startedAt={session.startedAt} />}
      />

      <View style={styles.section}>
        <SectionHeader title="Add Exercise" />
        <ExerciseForm workoutType={session.workoutType} onAdd={(input) => addExercise(session.id, input)} />
      </View>

      <LiveLiftMapPreview exercises={session.exercises} totalVolume={totalVolume} totalSets={totalSets} />

      <View style={styles.section}>
        <SectionHeader title="Logged Work" />
        <ExerciseList exercises={session.exercises} />
      </View>

      <WorkoutSummaryBar totalVolume={totalVolume} totalSets={totalSets} loading={finishing} onFinish={handleFinish} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
});
