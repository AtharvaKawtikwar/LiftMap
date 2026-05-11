'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronLeft } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { TabScreen } from '@/components/liftmap/layout/TabScreen';
import { WorkoutTemplatePreview } from '@/components/liftmap/workout/WorkoutTemplatePreview';
import { WorkoutTypeSelector } from '@/components/liftmap/workout/WorkoutTypeSelector';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { getDefaultTemplateForWorkoutType } from '@/lib/liftmap/exercise-library';
import type { WorkoutType } from '@/lib/liftmap/types';

export default function StartPage() {
  const router = useRouter();
  const { loading, isDemoMode, session, profile } = useAuth();
  const [selectedWorkoutType, setSelectedWorkoutType] = useState<WorkoutType>('push');
  const [loadingMode, setLoadingMode] = useState<'template' | 'empty' | null>(null);
  const { addExercise, startWorkout } = useWorkout();
  const template = useMemo(() => getDefaultTemplateForWorkoutType(selectedWorkoutType), [selectedWorkoutType]);
  const hasTemplate = template.length > 0;

  useEffect(() => {
    if (!loading && !isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }
    if (!loading && !isDemoMode && !profile) {
      router.replace('/onboarding');
    }
  }, [isDemoMode, loading, profile, router, session]);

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
      window.alert(`Could not start workout: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setLoadingMode(null);
    }
  }

  if (loading) {
    return <CenteredLoader label="Loading start workout" />;
  }

  return (
    <TabScreen>
      <ScreenContainer>
        <div className="mb-0.5 flex items-center gap-[14px]">
          <button className="ml-[-6px] flex size-9 items-center justify-center rounded-full text-[#888888]" onClick={() => router.push('/dashboard')} type="button">
            <ChevronLeft size={26} strokeWidth={2.4} />
          </button>
          <h1 className="text-[26px] font-bold tracking-[-0.04em] text-white">Start Workout</h1>
        </div>

        <WorkoutTypeSelector onSelect={setSelectedWorkoutType} selected={selectedWorkoutType} />
        <WorkoutTemplatePreview exercises={template} />

        <div className="space-y-[10px] pt-[10px]">
          {hasTemplate ? (
            <>
              <AppButton
                icon={<ArrowRight className="text-white" size={20} strokeWidth={2.5} />}
                iconPosition="right"
                loading={loadingMode === 'template'}
                onClick={() => handleStart(true)}
                title="Start with Template"
              />
              <AppButton loading={loadingMode === 'empty'} onClick={() => handleStart(false)} title="Start Empty Workout" variant="secondary" />
            </>
          ) : (
            <AppButton
              icon={<ArrowRight className="text-white" size={20} strokeWidth={2.5} />}
              iconPosition="right"
              loading={loadingMode === 'empty'}
              onClick={() => handleStart(false)}
              title="Start Workout"
            />
          )}
        </div>
      </ScreenContainer>
    </TabScreen>
  );
}
