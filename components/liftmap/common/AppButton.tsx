'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type AppButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  title: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function AppButton({
  title,
  icon,
  iconPosition = 'left',
  loading,
  variant = 'primary',
  className,
  disabled,
  type = 'button',
  ...props
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(
        'inline-flex min-h-14 w-full items-center justify-center rounded-xl px-[18px] text-base font-bold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-55',
        variant === 'primary' && 'bg-[#ff6b35] text-white shadow-[0_18px_36px_rgba(255,107,53,0.22)]',
        variant === 'secondary' && 'border border-[#262626] bg-[#141414] text-white',
        variant === 'ghost' && 'bg-transparent text-[#888888]',
        className,
      )}
      disabled={isDisabled}
      type={type}
      {...props}
    >
      {loading ? (
        <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : (
        <span className="flex items-center justify-center gap-[10px]">
          {iconPosition === 'left' ? icon : null}
          <span>{title}</span>
          {iconPosition === 'right' ? icon : null}
        </span>
      )}
    </button>
  );
}
