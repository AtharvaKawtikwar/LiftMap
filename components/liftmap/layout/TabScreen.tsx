import type { PropsWithChildren } from 'react';

import { BottomNav } from '@/components/liftmap/layout/BottomNav';
import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';

export function TabScreen({ children }: PropsWithChildren) {
  return (
    <PhoneShell>
      {children}
      <BottomNav />
    </PhoneShell>
  );
}
