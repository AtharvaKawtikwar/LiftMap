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

export default function SignupPage() {
  const router = useRouter();
  const { signUp, isDemoMode, loading, session } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (isDemoMode || session) {
      router.replace('/onboarding');
    }
  }, [isDemoMode, loading, router, session]);

  async function handleSignup() {
    if (!fullName.trim()) {
      window.alert('Add your name. LiftMap uses this on your share cards.');
      return;
    }

    if (!isDemoMode && (!email.trim() || password.length < 6)) {
      window.alert('Check your details. Use a valid email and a password with at least 6 characters.');
      return;
    }

    setBusy(true);
    setErrorMessage(null);

    try {
      await signUp({ fullName: fullName.trim(), email: email.trim(), password });
      router.replace('/onboarding');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not create your account.';
      setErrorMessage(message);
      window.alert(`Signup failed: ${message}`);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <CenteredLoader label="Loading signup" />;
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
          {isDemoMode ? <p className="text-[12px] text-[#888888]">Demo mode is active until Supabase env vars are added.</p> : null}
          {errorMessage ? <p className="text-[13px] font-bold text-[#ef4444]">{errorMessage}</p> : null}
          <FieldLabel label="Name" />
          <input className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none" onChange={(event) => setFullName(event.target.value)} placeholder="Your name" value={fullName} />
          <FieldLabel label="Email" />
          <input className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none" inputMode="email" onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" value={email} />
          <FieldLabel label="Password" />
          <input className="min-h-[52px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[16px] text-white outline-none" onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" value={password} />
        </div>

        <div className="space-y-[10px]">
          <AppButton loading={busy} onClick={handleSignup} title="Create Account" />
          <div className="py-2 text-center text-[14px] text-[#888888]">
            Already have an account?{' '}
            <Link className="font-bold text-white" href="/auth/login">
              Sign in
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
