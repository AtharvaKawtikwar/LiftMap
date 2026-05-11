import { router, useLocalSearchParams } from 'expo-router';
import { Hash, Share2, Sparkles } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { MuscleFocusCard } from '@/components/recap/MuscleFocusCard';
import { WorkoutStats } from '@/components/recap/WorkoutStats';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateMuscleSummary } from '@/lib/calculations';
import { muscleLabels, workoutTypeLabels } from '@/lib/constants';
import { calculateCurrentStreak } from '@/lib/date';
import { palette, radius, shadows, spacing, typefaces } from '@/src/theme';

export default function WorkoutRecapScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { completedSessions, getSession } = useWorkout();
  const session = getSession(sessionId);
  const streak = calculateCurrentStreak(completedSessions);
  const muscleFocus = session
    ? Object.entries(calculateMuscleSummary(session.exercises))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([muscle]) => muscleLabels[muscle as keyof typeof muscleLabels])
        .join(', ') || 'Full Body'
    : 'Full Body';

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
      <View style={styles.hero}>
        <View style={styles.successIcon}>
          <Sparkles color={palette.text} size={38} />
        </View>
        <Text style={styles.title}>Workout Complete!</Text>
        <Text style={styles.subtitle}>Another great {workoutTypeLabels[session.workoutType].toLowerCase()} session.</Text>
      </View>

      <LinearGradient colors={[palette.card, palette.surface]} style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryTitle}>{workoutTypeLabels[session.workoutType]}</Text>
          <Text style={styles.summarySubtitle}>{muscleFocus}</Text>
        </View>
        <WorkoutStats session={session} streak={streak} />
      </LinearGradient>

      <AppCard style={styles.topLiftCard}>
        <Text style={styles.topLiftTitle}>Top Lift</Text>
        <View style={styles.topLiftRow}>
          <Text style={styles.topLiftName}>{session.topLiftExercise ?? 'No lift yet'}</Text>
          <View style={styles.topLiftValueWrap}>
            <Hash color={palette.orange} size={18} />
            <Text style={styles.topLiftValue}>{session.topLiftWeight || 0} kg</Text>
          </View>
        </View>
      </AppCard>

      <MuscleFocusCard exercises={session.exercises} />

      <AppCard style={styles.quoteCard}>
        <Text style={styles.quote}>{`"${session.aiRecap ?? 'Consistency beats perfection. Another rep toward your best self.'}"`}</Text>
      </AppCard>

      <View style={styles.actions}>
        <AppButton
          title="Create Share Card"
          icon={<Sparkles color={palette.text} size={20} />}
          onPress={() => router.push(`/workout/${session.id}/share`)}
        />
        <AppButton title="Back to Home" variant="secondary" onPress={() => router.replace('/(tabs)/dashboard')} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.lg,
  },
  successIcon: {
    alignItems: 'center',
    backgroundColor: palette.green,
    borderRadius: radius.pill,
    height: 80,
    justifyContent: 'center',
    marginBottom: 6,
    width: 80,
    ...shadows.card,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 17,
    textAlign: 'center',
  },
  summaryCard: {
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.lg,
    padding: 24,
  },
  summaryHeader: {
    alignItems: 'center',
  },
  summaryTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '700',
  },
  summarySubtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  topLiftCard: {
    gap: spacing.md,
    padding: 24,
  },
  topLiftTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
  },
  topLiftRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topLiftName: {
    color: palette.textSecondary,
    flex: 1,
    fontFamily: typefaces.body,
    fontSize: 15,
  },
  topLiftValueWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  topLiftValue: {
    color: palette.orange,
    fontFamily: typefaces.display,
    fontSize: 26,
    fontWeight: '700',
  },
  quoteCard: {
    backgroundColor: 'rgba(255,107,53,0.08)',
    borderColor: 'rgba(255,107,53,0.2)',
  },
  quote: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 25,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
  },
});
