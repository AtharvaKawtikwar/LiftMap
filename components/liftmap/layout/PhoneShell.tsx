import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';

type PhoneShellProps = PropsWithChildren<{
  className?: string;
}>;

export function PhoneShell({ children, className }: PhoneShellProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto min-h-screen w-full max-w-[430px] bg-[#0a0a0a]">
        <div className={cn('min-h-screen', className)}>{children}</div>
      </div>
    </div>
  );
}
