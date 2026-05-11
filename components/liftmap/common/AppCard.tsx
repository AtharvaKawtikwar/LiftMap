import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export function AppCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-xl border border-[#262626] bg-[#141414] p-5', className)} {...props} />;
}
