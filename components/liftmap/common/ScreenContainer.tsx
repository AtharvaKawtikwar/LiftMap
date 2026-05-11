import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type ScreenContainerProps = HTMLAttributes<HTMLDivElement> & {
  noPadding?: boolean;
};

export function ScreenContainer({ className, noPadding, ...props }: ScreenContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto flex min-h-full w-full max-w-[448px] flex-col gap-6 px-6 pb-28 pt-7',
        noPadding && 'px-0 pb-0 pt-0',
        className,
      )}
      {...props}
    />
  );
}
