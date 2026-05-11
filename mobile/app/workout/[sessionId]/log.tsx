import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Hash, Plus, TrendingUp } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { AddExerciseModal } from '@/components/workout/AddExerciseModal';
import { AddSetModal, type AddSetTarget } from '@/components/workout/AddSetModal';
import type { ExerciseGroup } from '@/components/workout/ActiveExerciseCard';
import { ExerciseList } from '@/components/workout/ExerciseList';
import { WorkoutSummaryBar } from '@/components/workout/WorkoutSummaryBar';
import { WorkoutTimer } from '@/components/workout/WorkoutTimer';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateTotalSets, calculateTotalVolume } from '@/lib/calculations';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, spacing, typefaces } from '@/src/theme';

export default function WorkoutLogScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { addExercise, deleteExerciseGroup, finishWorkout, getSession } = useWorkout();
  const [finishing, setFinishing] = useState(false);
  const [addingSet, setAddingSet] = useState(false);
  const [deletingGroupKey, setDeletingGroupKey] = useState<string | null>(null);
  const [exerciseModalOpen, setExerciseModalOpen] = useState(false);
  const [setTarget, setSetTarget] = useState<AddSetTarget | null>(null);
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

  function handleStartSetForGroup(group: ExerciseGroup) {
    setSetTarget({
      exerciseName: group.exerciseName,
      muscleGroup: group.muscleGroup,
    });
  }

  function handleExerciseContinue(target: AddSetTarget) {
    setExerciseModalOpen(false);
    setSetTarget(target);
  }

  async function handleAddSet(input: { reps: number; weight: number }) {
    if (!session || !setTarget) {
      return;
    }

    setAddingSet(true);
    try {
      await addExercise(session.id, {
        exerciseName: setTarget.exerciseName,
        muscleGroup: setTarget.muscleGroup,
        sets: 1,
        ...input,
      });
      setSetTarget(null);
    } catch (error) {
      Alert.alert('Could not add set', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setAddingSet(false);
    }
  }

  function handleDeleteGroup(group: ExerciseGroup) {
    if (!session) {
      return;
    }

    Alert.alert('Delete exercise?', `Remove ${group.exerciseName} and all logged sets from this workout?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          setDeletingGroupKey(group.key);
          try {
            await deleteExerciseGroup(session.id, {
              exerciseName: group.exerciseName,
              muscleGroup: group.muscleGroup,
            });
          } catch (error) {
            Alert.alert('Could not delete exercise', error instanceof Error ? error.message : 'Try again in a moment.');
          } finally {
            setDeletingGroupKey(null);
          }
        },
      },
    ]);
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
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboard}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to start workout"
              onPress={() => router.replace('/(tabs)/start')}
              style={({ pressed }) => [styles.headerIcon, pressed && styles.pressed]}>
              <ChevronLeft color={palette.textSecondary} size={26} strokeWidth={2.4} />
            </Pressable>
            <Text style={styles.headerTitle}>{workoutTypeLabels[session.workoutType]}</Text>
            <View style={styles.headerIcon} />
          </View>

          <View style={styles.metricsRow}>
            <WorkoutTimer startedAt={session.startedAt} />
            <View style={styles.metricGroup}>
              <HeaderMetric icon={<TrendingUp color={palette.textSecondary} size={16} />} value={`${Math.round(totalVolume).toLocaleString()} kg`} />
              <HeaderMetric icon={<Hash color={palette.textSecondary} size={16} />} value={`${totalSets} sets`} />
            </View>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <ExerciseList
            exercises={session.exercises}
            deletingGroupKey={deletingGroupKey}
            onAddSet={handleStartSetForGroup}
            onDeleteGroup={handleDeleteGroup}
          />

          <Pressable accessibilityRole="button" onPress={() => setExerciseModalOpen(true)} style={({ pressed }) => [styles.addExerciseCard, pressed && styles.pressed]}>
            <View style={styles.addExerciseIcon}>
              <Plus color={palette.text} size={22} strokeWidth={2.5} />
            </View>
            <Text style={styles.addExerciseText}>Add Exercise</Text>
          </Pressable>
        </ScrollView>

        <WorkoutSummaryBar totalVolume={totalVolume} totalSets={totalSets} loading={finishing} onFinish={handleFinish} />

        <AddExerciseModal
          visible={exerciseModalOpen}
          workoutType={session.workoutType}
          onClose={() => setExerciseModalOpen(false)}
          onContinue={handleExerciseContinue}
        />
        <AddSetModal
          visible={Boolean(setTarget)}
          target={setTarget}
          loading={addingSet}
          onClose={() => setSetTarget(null)}
          onSubmit={handleAddSet}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function HeaderMetric({ icon, value }: { icon: ReactNode; value: string }) {
  return (
    <View style={styles.headerMetric}>
      {icon}
      <Text style={styles.headerMetricText}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: palette.background,
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  header: {
    backgroundColor: palette.background,
    borderBottomColor: palette.border,
    borderBottomWidth: 2,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerIcon: {
    alignItems: 'center',
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  headerTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  metricsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricGroup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
  },
  headerMetric: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  headerMetricText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '700',
  },
  content: {
    alignSelf: 'center',
    gap: spacing.lg,
    maxWidth: 448,
    paddingBottom: 118,
    paddingHorizontal: 24,
    paddingTop: 24,
    width: '100%',
  },
  pressed: {
    opacity: 0.72,
  },
  addExerciseCard: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    minHeight: 64,
    padding: 18,
  },
  addExerciseIcon: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderRadius: 999,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  addExerciseText: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '700',
  },
});
