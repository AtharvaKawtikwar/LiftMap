'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dumbbell } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';
import { useAuth } from '@/contexts/AuthContext';
import { supabaseEnvError } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const { signIn, isDemoMode, loading, session, profile } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (isDemoMode || session) {
      router.replace(profile || isDemoMode ? '/dashboard' : '/onboarding');
    }
  }, [isDemoMode, loading, profile, router, session]);

  async function handleLogin() {
    setBusy(true);
    setErrorMessage(null);

    try {
      const nextProfile = await signIn(email.trim(), password);
      router.replace(nextProfile || isDemoMode ? '/dashboard' : '/onboarding');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Please check your email and password.';
      setErrorMessage(message);
      window.alert(`Sign in failed: ${message}`);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <CenteredLoader label="Loading sign in" />;
  }

  return (
    <PhoneShell>
      <ScreenContainer className="justify-center pb-10">
        <div className="flex items-center gap-[10px] text-center">
          <div className="mb-[14px] flex size-20 items-center justify-center self-center rounded-[28px] bg-[#ff6b35] shadow-[0_18px_36px_rgba(255,107,53,0.22)]">
            <Dumbbell className="text-white" size={40} strokeWidth={2.6} />
          </div>
          <h1 className="text-[42px] font-bold tracking-[-0.06em] text-white">LiftMap</h1>
          <p className="text-[15px] text-[#888888]">Track workouts. Build streaks. Share proof.</p>
        </div>

        <div className="mt-7 space-y-[9px]">
          {isDemoMode ? <p className="text-[12px] leading-[18px] text-[#888888]">{supabaseEnvError} Demo mode still lets you explore the full flow.</p> : null}
          {errorMessage ? <p className="text-[13px] font-bold text-[#ef4444]">{errorMessage}</p> : null}
          <FieldLabel label="Email" />
          <input
            className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none"
            inputMode="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            value={email}
          />
          <FieldLabel label="Password" />
          <input
            className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            type="password"
            value={password}
          />
        </div>

        <div className="space-y-[10px]">
          <AppButton loading={busy} onClick={handleLogin} title={isDemoMode ? 'Continue in Demo Mode' : 'Sign In'} />
          <div className="py-2 text-center text-[14px] text-[#888888]">
            New here?{' '}
            <Link className="font-bold text-white" href="/auth/signup">
              Create account
            </Link>
          </div>
        </div>
      </ScreenContainer>
    </PhoneShell>
  );
}

function FieldLabel({ label }: { label: string }) {
  return <label className="px-1 text-[15px] font-bold text-white">{label}</label>;
}
