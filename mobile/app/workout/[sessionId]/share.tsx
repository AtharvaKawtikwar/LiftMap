import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import ViewShot, { captureRef } from 'react-native-view-shot';

import { AppButton } from '@/components/common/AppButton';
import { AppCard } from '@/components/common/AppCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ScreenContainer } from '@/components/common/ScreenContainer';
import { Header } from '@/components/layout/Header';
import { ShareCardMinimal } from '@/components/recap/ShareCardMinimal';
import { ShareCardMuscleMap } from '@/components/recap/ShareCardMuscleMap';
import { ShareCardPhoto } from '@/components/recap/ShareCardPhoto';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateMuscleSummary } from '@/lib/calculations';
import { defaultQuote, demoShareCardStats, muscleLabels, workoutTypeLabels } from '@/lib/constants';
import { isSupabaseConfigured } from '@/lib/supabase';
import { uploadShareCard } from '@/lib/storage';
import { palette, radius, spacing, typefaces } from '@/src/theme';
import type { ShareCardTemplate } from '@/types/workout';

const templates: { id: ShareCardTemplate; label: string }[] = [
  { id: 'photo', label: 'Photo Card' },
  { id: 'minimal', label: 'Minimal Stats' },
  { id: 'muscle_map', label: 'Muscle Map' },
];

export default function ShareCardScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const { profile, user } = useAuth();
  const { getSession, recordShareCard } = useWorkout();
  const [template, setTemplate] = useState<ShareCardTemplate>('photo');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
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
      };
    }

    const muscleSummary = calculateMuscleSummary(session.exercises);
    const focus =
      Object.entries(muscleSummary)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([muscle]) => muscleLabels[muscle as keyof typeof muscleLabels])
        .join(' / ') || 'Full Body';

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
    };
  }, [profile?.full_name, session]);

  async function pickPhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photo permission needed', 'Choose a workout photo to place behind your share card.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [9, 16],
      quality: 0.92,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0]?.uri ?? null);
      setTemplate('photo');
    }
  }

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

  if (!session) {
    return (
      <ScreenContainer>
        <Header eyebrow="Share Preview" title="Sample card" subtitle="Finish a workout to generate this from real stats." />
        <View style={styles.previewWrap}>
          <ShareCardMinimal {...shareData} />
        </View>
        <EmptyState
          title="No workout attached"
          description="The editor is ready, but it needs a completed session for real export history."
          ctaLabel="Start Workout"
          onPress={() => router.replace('/(tabs)/start')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Share Card</Text>
        <Text style={styles.subtitle}>Pick a template, add a photo, then save or share.</Text>
      </View>

      <View style={styles.templateRow}>
        {templates.map((item) => (
          <Pressable key={item.id} onPress={() => setTemplate(item.id)} style={[styles.templateButton, template === item.id && styles.templateActive]}>
            <Text style={[styles.templateText, template === item.id && styles.templateTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.previewWrap}>
        <ViewShot options={{ format: 'png', quality: 1 }}>
          <View ref={cardRef} collapsable={false}>
            {template === 'photo' ? <ShareCardPhoto photoUri={photoUri} quote={caption} {...shareData} /> : null}
            {template === 'minimal' ? <ShareCardMinimal quote={caption} {...shareData} /> : null}
            {template === 'muscle_map' ? <ShareCardMuscleMap /> : null}
          </View>
        </ViewShot>
      </View>

      <AppCard style={styles.controls}>
        <Text style={styles.controlTitle}>Customize</Text>
        <AppButton title={photoUri ? 'Change Photo' : 'Pick Photo'} variant="secondary" onPress={pickPhoto} />
        {photoUri ? <AppButton title="Remove Photo" variant="ghost" onPress={() => setPhotoUri(null)} /> : null}
        <View style={styles.captionWrap}>
          <Text style={styles.captionLabel}>Caption</Text>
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
        <AppButton title="Download / Save" variant="secondary" loading={exporting} onPress={saveCard} style={styles.flexButton} />
        <AppButton title="Share" loading={exporting} onPress={shareCard} style={styles.flexButton} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 5,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 15,
    lineHeight: 21,
  },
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
  templateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  templateButton: {
    backgroundColor: palette.surface,
    borderRadius: radius.pill,
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  templateActive: {
    backgroundColor: palette.orange,
  },
  templateText: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
  templateTextActive: {
    color: palette.text,
  },
  captionWrap: {
    gap: 8,
  },
  captionLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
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
