import type { ReactNode } from 'react';

import { AppButton } from '@/components/liftmap/common/AppButton';

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  ctaLabel?: string;
  onPress?: () => void;
};

export function EmptyState({ icon, title, description, ctaLabel, onPress }: EmptyStateProps) {
  return (
    <div className="flex items-center gap-[10px] rounded-2xl border border-[#262626] bg-[#141414] px-7 py-9 text-center">
      {icon ? <div className="mb-1 flex size-[54px] items-center justify-center rounded-full bg-[#1a1a1a]">{icon}</div> : null}
      <h3 className="text-[22px] font-bold text-white">{title}</h3>
      <p className="text-[14px] leading-[21px] text-[#888888]">{description}</p>
      {ctaLabel && onPress ? <AppButton className="mt-2" title={ctaLabel} onClick={onPress} /> : null}
    </div>
  );
}
