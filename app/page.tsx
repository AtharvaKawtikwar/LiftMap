'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage() {
  const router = useRouter();
  const { loading, session, profile, isDemoMode } = useAuth();

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }

    if (!isDemoMode && !profile) {
      router.replace('/onboarding');
      return;
    }

    router.replace('/dashboard');
  }, [isDemoMode, loading, profile, router, session]);

  return <CenteredLoader label="Loading LiftMap" />;
}
