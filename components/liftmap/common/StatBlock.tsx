import type { ReactNode } from 'react';

import { AppCard } from '@/components/liftmap/common/AppCard';

type StatBlockProps = {
  icon?: ReactNode;
  value: string;
  label: string;
  className?: string;
};

export function StatBlock({ icon, value, label, className }: StatBlockProps) {
  return (
    <AppCard className={className}>
      {icon}
      <div className="mt-2 text-[30px] font-bold tracking-[-0.04em] text-white">{value}</div>
      <div className="mt-1 text-[14px] text-[#888888]">{label}</div>
    </AppCard>
  );
}
