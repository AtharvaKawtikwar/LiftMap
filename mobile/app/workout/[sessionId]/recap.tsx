import { router, useLocalSearchParams } from 'expo-router';
import { Share2 } from 'lucide-react-native';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { MuscleFocusCard } from '@/components/recap/MuscleFocusCard';
import { WorkoutStats } from '@/components/recap/WorkoutStats';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateCurrentStreak } from '@/lib/date';
import { workoutTypeLabels } from '@/lib/constants';
import { palette, spacing, typefaces } from '@/src/theme';

export default function WorkoutRecapScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { completedSessions, getSession } = useWorkout();
  const session = getSession(sessionId);
  const streak = calculateCurrentStreak(completedSessions);

  if (!session) {
    return (
      <ScreenContainer>
        <EmptyState
          icon={<Share2 color={palette.orange} size={24} />}
          title="Recap not found"
          description="The workout may not be in local state yet. Start and finish a new session to create a recap."
          ctaLabel="Start Workout"
          onPress={() => router.replace('/(tabs)/start')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Header eyebrow="Workout Complete" title={workoutTypeLabels[session.workoutType]} subtitle="That is another proof point. Make it visible." />

      <View style={styles.glowCard}>
        <Text style={styles.complete}>Workout Complete</Text>
        <Text style={styles.streak}>{streak > 0 ? `${streak} day streak` : 'Streak starts now'}</Text>
      </View>

      <WorkoutStats session={session} />
      <MuscleFocusCard exercises={session.exercises} />

      <AppCard>
        <Text style={styles.aiTitle}>LiftMap Recap</Text>
        <Text style={styles.aiCopy}>
          {session.aiRecap ?? 'You showed up, put in the work, and created another data point your future self can trust.'}
        </Text>
      </AppCard>

      <AppButton title="Create Share Card" onPress={() => router.push(`/workout/${session.id}/share`)} />
      <AppButton title="Back to Home" variant="secondary" onPress={() => router.replace('/(tabs)/dashboard')} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  glowCard: {
    backgroundColor: palette.surfaceWarm,
    borderColor: '#3b2618',
    borderRadius: 28,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
    ...(Platform.OS === 'web'
      ? { boxShadow: '0 20px 42px rgba(249, 115, 22, 0.2)' }
      : {
          shadowColor: palette.orange,
          shadowOpacity: 0.28,
          shadowRadius: 26,
        }),
  },
  complete: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  streak: {
    alignSelf: 'flex-start',
    backgroundColor: palette.greenSoft,
    borderRadius: 999,
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  aiTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  aiCopy: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
});
