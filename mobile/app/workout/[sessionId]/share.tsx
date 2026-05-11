import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { useLocalSearchParams } from 'expo-router';
import { Download, Share2 } from 'lucide-react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import ViewShot, { captureRef } from 'react-native-view-shot';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { ShareCardMuscleMap } from '@/components/recap/ShareCardMuscleMap';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateMuscleSummary } from '@/lib/calculations';
import { defaultQuote, demoShareCardStats, muscleLabels, workoutTypeLabels } from '@/lib/constants';
import { isSupabaseConfigured } from '@/lib/supabase';
import { uploadShareCard } from '@/lib/storage';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { MuscleGroup } from '@/types/workout';

export default function ShareCardScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { profile, user } = useAuth();
  const { getSession, recordShareCard } = useWorkout();
  const [caption, setCaption] = useState(defaultQuote);
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef<View>(null);
  const session = getSession(sessionId);

  useEffect(() => {
    setCaption(session?.aiCaption ?? defaultQuote);
  }, [session?.aiCaption]);

  const shareData = useMemo(() => {
    if (!session) {
      return {
        name: profile?.full_name ?? demoShareCardStats.name,
        workoutTitle: demoShareCardStats.workout,
        durationMinutes: demoShareCardStats.duration,
        topLiftWeight: demoShareCardStats.topLift,
        topLiftExercise: demoShareCardStats.topLiftExercise,
        totalVolume: demoShareCardStats.volume,
        totalSets: demoShareCardStats.sets,
        streakLabel: demoShareCardStats.streakLabel,
        focus: demoShareCardStats.focus,
        focusMuscles: ['chest', 'shoulders', 'triceps'] as MuscleGroup[],
      };
    }

    const muscleSummary = calculateMuscleSummary(session.exercises);
    const focusEntries = Object.entries(muscleSummary)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    const focusMuscles = focusEntries.map(([muscle]) => muscle as MuscleGroup);
    const focus = focusEntries.map(([muscle]) => muscleLabels[muscle as keyof typeof muscleLabels]).join(' • ') || 'Full Body';

    const topLiftExercise =
      session.topLiftWeight > 0 ? (session.topLiftExercise ?? demoShareCardStats.topLiftExercise ?? 'No lift yet') : 'No lift yet';

    return {
      name: profile?.full_name ?? 'Atharva',
      workoutTitle: `${workoutTypeLabels[session.workoutType]} Complete`,
      durationMinutes: session.durationMinutes,
      topLiftWeight: session.topLiftWeight,
      topLiftExercise,
      totalVolume: session.totalVolume,
      totalSets: session.totalSets,
      streakLabel: '3 Week Streak',
      focus,
      focusMuscles,
    };
  }, [profile?.full_name, session]);

  async function captureCard() {
    if (!cardRef.current) {
      throw new Error('Share card preview is not ready yet.');
    }

    return captureRef(cardRef, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });
  }

  async function rememberExport(uri: string) {
    if (!session) {
      return uri;
    }

    if (isSupabaseConfigured && user) {
      try {
        const publicUrl = await uploadShareCard(user.id, session.id, uri);
        await recordShareCard(session.id, publicUrl);
        return publicUrl;
      } catch {
        await recordShareCard(session.id, uri);
        return uri;
      }
    }

    await recordShareCard(session.id, uri);
    return uri;
  }

  async function saveCard() {
    setExporting(true);
    try {
      const uri = await captureCard();
      const permission = await MediaLibrary.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Media permission needed', 'Allow photo library access to save your LiftMap card.');
        return;
      }

      await MediaLibrary.createAssetAsync(uri);
      await rememberExport(uri);
      Alert.alert('Saved', 'Your LiftMap card was saved to your photo library.');
    } catch (error) {
      Alert.alert('Could not save card', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setExporting(false);
    }
  }

  async function shareCard() {
    setExporting(true);
    try {
      const uri = await captureCard();
      await rememberExport(uri);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          dialogTitle: 'Share your LiftMap card',
          mimeType: 'image/png',
          UTI: 'public.png',
        });
      } else {
        await Share.share({ message: `${shareData.workoutTitle} on LiftMap. ${Math.round(shareData.totalVolume).toLocaleString()} kg moved.` });
      }
    } catch (error) {
      Alert.alert('Could not share card', error instanceof Error ? error.message : 'Try again in a moment.');
    } finally {
      setExporting(false);
    }
  }

  return (
    <ScreenContainer>
      <Header
        eyebrow="Share Card"
        title="Your Muscle Map"
        subtitle="Turn today's workout into proof worth sharing."
      />

      <View style={styles.previewWrap}>
        <ViewShot options={{ format: 'png', quality: 1 }}>
          <View ref={cardRef} collapsable={false}>
            <ShareCardMuscleMap quote={caption} {...shareData} />
          </View>
        </ViewShot>
      </View>

      <AppCard style={styles.controls}>
        <Text style={styles.controlTitle}>Caption</Text>
        <View style={styles.captionWrap}>
          <TextInput
            multiline
            onChangeText={setCaption}
            placeholder="Showed up. Put in the work."
            placeholderTextColor={palette.dim}
            style={styles.captionInput}
            value={caption}
          />
        </View>
      </AppCard>

      <View style={styles.buttonRow}>
        <AppButton
          title="Download / Save"
          icon={<Download color={palette.text} size={19} />}
          variant="secondary"
          loading={exporting}
          onPress={saveCard}
          style={styles.flexButton}
        />
        <AppButton
          title="Share"
          icon={<Share2 color={palette.text} size={19} />}
          loading={exporting}
          onPress={shareCard}
          style={styles.flexButton}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  previewWrap: {
    alignItems: 'center',
  },
  controls: {
    gap: spacing.md,
  },
  controlTitle: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '900',
  },
  captionWrap: {
    gap: 0,
  },
  captionInput: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    minHeight: 72,
    paddingHorizontal: 12,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flexButton: {
    flex: 1,
  },
});
