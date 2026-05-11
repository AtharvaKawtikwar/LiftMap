'use client';

import type { PropsWithChildren } from 'react';

import { AuthProvider } from '@/contexts/AuthContext';
import { WorkoutProvider } from '@/contexts/WorkoutContext';

export function Providers({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <WorkoutProvider>{children}</WorkoutProvider>
    </AuthProvider>
  );
}
