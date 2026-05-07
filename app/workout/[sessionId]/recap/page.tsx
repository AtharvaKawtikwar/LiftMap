'use client';

import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import html2canvas from 'html2canvas';
import {
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Flame,
  Home,
  ImagePlus,
  MessageSquareText,
  Share2,
  Trophy,
  Upload,
} from 'lucide-react';

import {
  ErrorScreen,
  LoadingScreen,
  PhoneShell,
  PrimaryAction,
  StatTile,
} from '@/components/gymstreak/ui';
import { Button } from '@/components/ui/button';
import { MuscleHeatmap } from '@/components/recap/MuscleHeatmap';
import {
  buildShareCaption,
  ShareCard,
  ShareCardPrivacy,
  shareCardTemplates,
  ShareCardTemplate,
} from '@/components/recap/ShareCard';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import { calculateMuscleSummary } from '@/lib/workout-calculations';
import { Profile } from '@/types/database';
import { WorkoutExercise, WorkoutSession } from '@/types/workout';

const defaultPrivacy: ShareCardPrivacy = {
  showName: true,
  showGym: true,
  showVolume: true,
  showPhoto: true,
};

const privacyOptions: {
  key: keyof ShareCardPrivacy;
  label: string;
}[] = [
  { key: 'showName', label: 'Name' },
  { key: 'showGym', label: 'Gym' },
  { key: 'showVolume', label: 'Volume' },
  { key: 'showPhoto', label: 'Photo' },
];

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) return `${hours}h${mins ? ` ${mins}m` : ''}`;
  return `${mins}m`;
}

function templateFileName(template: ShareCardTemplate) {
  return `liftmap-${template}.png`;
}

export default function RecapWorkoutPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;
  const router = useRouter();

  const [session, setSession] = useState<WorkoutSession | null>(null);
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [template, setTemplate] = useState<ShareCardTemplate>('workout-complete');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState<ShareCardPrivacy>(defaultPrivacy);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const shareCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          router.push('/auth/login');
          return;
        }

        const { data: sessionData, error: sessionError } = await supabase
          .from('workout_sessions')
          .select('*')
          .eq('id', sessionId)
          .eq('user_id', user.id)
          .single();

        if (sessionError) {
          setError('Session not found');
          return;
        }

        const { data: exercisesData, error: exercisesError } = await supabase
          .from('workout_exercises')
          .select('*')
          .eq('session_id', sessionId)
          .order('id');

        if (exercisesError) {
          setError('Failed to load exercises');
          return;
        }

        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        const { data: sessionsData, error: sessionsError } = await supabase
          .from('workout_sessions')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'completed')
          .order('started_at', { ascending: false });

        if (sessionsError) {
          setError('Failed to load share stats');
          return;
        }

        setSession(sessionData);
        setExercises(exercisesData || []);
        setProfile(profileData);
        setSessions(sessionsData || []);
      } catch {
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [sessionId, router]);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const caption = useMemo(() => {
    if (!session) return '';

    return buildShareCaption({
      template,
      session,
      exercises,
      sessions,
    });
  }, [exercises, session, sessions, template]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoUrl(URL.createObjectURL(file));
    setPrivacy((current) => ({ ...current, showPhoto: true }));
  };

  const togglePrivacy = (key: keyof ShareCardPrivacy) => {
    setPrivacy((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  const captureCardBlob = async () => {
    if (!shareCardRef.current) return null;

    const canvas = await html2canvas(shareCardRef.current, {
      backgroundColor: null,
      scale: 3,
      useCORS: true,
    });

    return await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, 'image/png');
    });
  };

  const handleDownloadCard = async () => {
    setSharing(true);
    setError(null);

    try {
      const blob = await captureCardBlob();
      if (!blob) return;

      const link = document.createElement('a');
      link.download = templateFileName(template);
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error('Failed to generate share card:', err);
      setError('Failed to download share card');
    } finally {
      setSharing(false);
    }
  };

  const handleNativeShareCard = async () => {
    setSharing(true);
    setError(null);

    try {
      const blob = await captureCardBlob();
      if (!blob) return;

      if (typeof navigator.share !== 'function') {
        await navigator.clipboard?.writeText(caption);
        setCaptionCopied(true);
        setError('Native sharing is not available here, so I copied the caption instead.');
        return;
      }

      const file = new File([blob], templateFileName(template), { type: 'image/png' });
      const shareData: ShareData = {
        title: 'LiftMap workout',
        text: caption,
        files: [file],
      };

      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
      } else {
        await navigator.share({
          title: 'LiftMap workout',
          text: caption,
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      console.error('Failed to share card:', err);
      setError('Failed to open native share');
    } finally {
      setSharing(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCaptionCopied(true);
      window.setTimeout(() => setCaptionCopied(false), 1600);
    } catch {
      setError('Failed to copy caption');
    }
  };

  if (loading) return <LoadingScreen label="Loading recap" />;
  if (error && !session) return <ErrorScreen message={error} />;
  if (!session) return <ErrorScreen message="Session not found" />;

  const muscleSummary = calculateMuscleSummary(exercises);

  return (
    <PhoneShell activeTab="stats" className="px-5 pt-10">
      <header className="mb-8 text-center">
        <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-linear-to-br from-[#ff9b3f] via-[#d3ce63] to-[#73ea7d]">
          <Trophy className="size-10 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-[34px] font-black leading-none tracking-[-0.06em]">Workout Complete!</h1>
        <p className="mt-3 text-[17px] text-[#b7beca]">Now make the post look as good as the effort.</p>
      </header>

      <section className="grid grid-cols-2 gap-[14px]">
        <StatTile
          icon={Flame}
          value={formatDuration(session.duration_minutes || 0)}
          label="Duration"
          gradient
        />
        <StatTile icon={Trophy} value={session.total_sets || 0} label="Sets" tone="green" />
        <StatTile
          icon={Share2}
          value={(session.total_volume || 0).toLocaleString()}
          label="Volume"
          className="col-span-2"
        />
      </section>

      <section className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-black tracking-[-0.04em]">Share Studio</h2>
            <p className="mt-1 text-[15px] leading-snug text-[#b7beca]">
              Pick a card, add a gym photo, hide anything private, then post it.
            </p>
          </div>
          <SparkleBadge />
        </div>

        <div className="grid gap-3">
          {shareCardTemplates.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTemplate(item.id)}
              className={cn(
                'rounded-[16px] border p-4 text-left transition',
                template === item.id
                  ? 'border-[#ff6333] bg-[#2a140e]'
                  : 'border-[#2a2a2a] bg-[#101010] hover:bg-[#151515]'
              )}
            >
              <div className="text-[17px] font-black tracking-[-0.03em]">{item.label}</div>
              <p className="mt-1 text-[14px] leading-snug text-[#b7beca]">{item.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-[16px] border border-dashed border-[#3a3a3a] bg-[#101010] p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-[13px] bg-[#2a2a2a] text-white">
              <ImagePlus className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-black">Post-workout photo</p>
              <p className="mt-1 text-[13px] leading-snug text-[#b7beca]">
                Use a mirror shot, pump photo, gym floor shot, or leave it graphic-only.
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="flex h-12 cursor-pointer items-center justify-center rounded-[14px] bg-[#2a2a2a] text-sm font-black text-white">
              <Upload className="mr-2 size-4" />
              Upload
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>
            <button
              type="button"
              onClick={() => setPhotoUrl(null)}
              disabled={!photoUrl}
              className="h-12 rounded-[14px] border border-[#2d2d2d] text-sm font-black text-white disabled:text-white/35"
            >
              Remove
            </button>
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#b7beca]">
            Privacy
          </p>
          <div className="grid grid-cols-2 gap-3">
            {privacyOptions.map((item) => {
              const enabled = privacy[item.key];

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => togglePrivacy(item.key)}
                  className={cn(
                    'flex h-11 items-center justify-center rounded-[14px] border text-sm font-black',
                    enabled
                      ? 'border-[#00f080] bg-[#002a17] text-[#00f080]'
                      : 'border-[#2d2d2d] bg-[#101010] text-[#b7beca]'
                  )}
                >
                  {enabled ? <Eye className="mr-2 size-4" /> : <EyeOff className="mr-2 size-4" />}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto pb-2">
          <div className="flex min-w-max justify-center">
            <ShareCard
              ref={shareCardRef}
              session={session}
              exercises={exercises}
              profile={profile}
              sessions={sessions}
              template={template}
              photoUrl={photoUrl}
              privacy={privacy}
            />
          </div>
        </div>

        <div className="mt-5 rounded-[16px] border border-[#2a2a2a] bg-[#101010] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-[17px] font-black">Suggested caption</h3>
            <button
              type="button"
              onClick={handleCopyCaption}
              className="flex items-center rounded-full bg-[#2a2a2a] px-3 py-1.5 text-xs font-black text-white"
            >
              {captionCopied ? <Check className="mr-1.5 size-4 text-[#00f080]" /> : <Copy className="mr-1.5 size-4" />}
              {captionCopied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-[15px] leading-6 text-[#b7beca]">{caption}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3">
          <PrimaryAction onClick={handleNativeShareCard} disabled={sharing}>
            <Share2 className="mr-2 size-5" />
            {sharing ? 'Preparing...' : 'Share Card'}
          </PrimaryAction>
          <Button
            onClick={handleDownloadCard}
            disabled={sharing}
            className="h-14 rounded-[16px] bg-[#2a2a2a] text-[16px] font-black text-white hover:bg-[#333]"
          >
            <Download className="mr-2 size-5" />
            Download PNG
          </Button>
        </div>
      </section>

      {(session.ai_recap || session.ai_caption) ? (
        <section className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
          <div className="mb-4 flex items-center gap-3">
            <MessageSquareText className="size-6 text-[#00f080]" />
            <h2 className="text-[22px] font-black tracking-[-0.04em]">AI Recap</h2>
          </div>
          {session.ai_recap ? <p className="text-[16px] leading-7 text-[#b7beca]">{session.ai_recap}</p> : null}
          {session.ai_caption ? (
            <p className="mt-4 rounded-[14px] bg-[#2a2a2a] p-4 text-[15px] font-bold">
              {session.ai_caption}
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
        <h2 className="mb-5 text-[22px] font-black tracking-[-0.04em]">Muscle Groups Worked</h2>
        <MuscleHeatmap muscleSummary={muscleSummary} />
      </section>

      <section className="mt-7 space-y-3">
        <h2 className="text-[22px] font-black tracking-[-0.04em]">Exercise Summary</h2>
        {exercises.length === 0 ? (
          <div className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6 text-center text-[#b7beca]">
            No exercises were logged.
          </div>
        ) : (
          exercises.map((exercise) => (
            <div key={exercise.id} className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[18px] font-black tracking-[-0.03em]">{exercise.exercise_name}</h3>
                  <p className="mt-2 text-[15px] text-[#b7beca]">
                    {exercise.sets} sets x {exercise.reps} reps @ {exercise.weight_kg}kg
                  </p>
                </div>
                <span className="rounded-full bg-[#2a140e] px-3 py-1 text-sm font-black text-[#ff6333]">
                  {exercise.sets * exercise.reps * (exercise.weight_kg || 0)}
                </span>
              </div>
            </div>
          ))
        )}
      </section>

      {error ? (
        <p className="mt-5 rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
          {error}
        </p>
      ) : null}

      <Button
        variant="outline"
        onClick={() => router.push('/dashboard')}
        className="mt-7 h-14 w-full rounded-[16px] border-[#2d2d2d] bg-transparent text-[16px] font-black text-white hover:bg-[#191919]"
      >
        <Home className="mr-2 size-5" />
        Back to Dashboard
      </Button>
    </PhoneShell>
  );
}

function SparkleBadge() {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-linear-to-br from-[#ff9140] via-[#bbb65f] to-[#3eea71]">
      <Trophy className="size-6 text-white" strokeWidth={2.5} />
    </div>
  );
}
