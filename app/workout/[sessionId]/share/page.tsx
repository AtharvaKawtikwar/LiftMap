'use client';

import html2canvas from 'html2canvas';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Download, Share2 } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { AppCard } from '@/components/liftmap/common/AppCard';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { Header } from '@/components/liftmap/layout/Header';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';
import { ShareCardMuscleMap } from '@/components/liftmap/recap/ShareCardMuscleMap';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateMuscleSummary } from '@/lib/liftmap/calculations';
import { defaultQuote, demoShareCardStats, muscleLabels, workoutTypeLabels } from '@/lib/liftmap/constants';
import { uploadShareCard } from '@/lib/liftmap/storage';
import type { MuscleGroup } from '@/lib/liftmap/types';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export default function ShareCardPage() {
  const params = useParams<{ sessionId: string }>();
  const { profile, user, loading, session: authSession, isDemoMode } = useAuth();
  const { getSession, recordShareCard } = useWorkout();
  const [caption, setCaption] = useState(defaultQuote);
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const session = getSession(params.sessionId);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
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

    return html2canvas(cardRef.current, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
    });
  }

  async function canvasToBlob(canvas: HTMLCanvasElement) {
    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Could not export card image.'));
          return;
        }

        resolve(blob);
      }, 'image/png');
    });
  }

  async function rememberExport(blob: Blob, fallbackUrl: string) {
    if (!session) {
      return fallbackUrl;
    }

    if (isSupabaseConfigured && user) {
      try {
        const publicUrl = await uploadShareCard(user.id, session.id, blob);
        await recordShareCard(session.id, publicUrl);
        return publicUrl;
      } catch {
        await recordShareCard(session.id, fallbackUrl);
        return fallbackUrl;
      }
    }

    await recordShareCard(session.id, fallbackUrl);
    return fallbackUrl;
  }

  async function saveCard() {
    setExporting(true);
    try {
      const canvas = await captureCard();
      const blob = await canvasToBlob(canvas);
      const url = URL.createObjectURL(blob);
      await rememberExport(blob, url);

      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'liftmap-muscle-map.png';
      anchor.click();
    } catch (error) {
      window.alert(`Could not save card: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setExporting(false);
    }
  }

  async function shareCard() {
    setExporting(true);
    try {
      const canvas = await captureCard();
      const blob = await canvasToBlob(canvas);
      const url = URL.createObjectURL(blob);
      await rememberExport(blob, url);
      const file = new File([blob], 'liftmap-muscle-map.png', { type: 'image/png' });

      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({
          files: [file],
          title: 'Share your LiftMap card',
          text: `${shareData.workoutTitle} on LiftMap. ${Math.round(shareData.totalVolume).toLocaleString()} kg moved.`,
        });
      } else {
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'liftmap-muscle-map.png';
        anchor.click();
      }
    } catch (error) {
      window.alert(`Could not share card: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setExporting(false);
    }
  }

  if (loading || (!isDemoMode && !authSession)) {
    return <CenteredLoader label="Loading share card" />;
  }

  return (
    <PhoneShell>
      <ScreenContainer>
        <Header eyebrow="Share Card" subtitle="Turn today's workout into proof worth sharing." title="Your Muscle Map" />

        <div className="flex justify-center">
          <div ref={cardRef}>
            <ShareCardMuscleMap quote={caption} {...shareData} />
          </div>
        </div>

        <AppCard className="space-y-[14px]">
          <div className="text-[18px] font-black text-white">Caption</div>
          <textarea
            className="min-h-[72px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-3 py-2.5 text-[14px] text-white outline-none"
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Showed up. Put in the work."
            value={caption}
          />
        </AppCard>

        <div className="grid grid-cols-2 gap-[10px]">
          <AppButton className="w-full" icon={<Download className="text-white" size={19} />} loading={exporting} onClick={saveCard} title="Download / Save" variant="secondary" />
          <AppButton className="w-full" icon={<Share2 className="text-white" size={19} />} loading={exporting} onClick={shareCard} title="Share" />
        </div>
      </ScreenContainer>
    </PhoneShell>
  );
}
