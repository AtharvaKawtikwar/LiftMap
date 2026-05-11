'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { History, Home, Plus, User } from 'lucide-react';

import { cn } from '@/lib/utils';

const tabs = [
  { href: '/dashboard', label: 'Home', icon: Home, id: 'dashboard' },
  { href: '/start', label: 'Start', icon: Plus, id: 'start' },
  { href: '/history', label: 'History', icon: History, id: 'history' },
  { href: '/profile', label: 'Profile', icon: User, id: 'profile' },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] border-t-2 border-[#262626] bg-[#0a0a0a] px-4 pb-2 pt-2">
      <div className="grid grid-cols-4 items-end">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          const isStart = tab.id === 'start';
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex flex-col items-center justify-center rounded-full text-center',
                isStart ? '-mt-3 min-h-[60px]' : 'min-h-[52px]',
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center rounded-full',
                  isStart
                    ? 'size-14 bg-[#ff6b35] text-white shadow-[0_18px_36px_rgba(255,107,53,0.22)]'
                    : 'h-[34px] w-14 text-[#888888]',
                  isActive && !isStart && 'text-[#ff6b35]',
                )}
              >
                <Icon size={isStart ? 28 : 24} strokeWidth={isStart ? 2.5 : isActive ? 2.8 : 2.2} />
              </div>
              {!isStart ? (
                <span className={cn('mt-1 text-[12px] font-semibold', isActive ? 'text-[#ff6b35]' : 'text-[#888888]')}>
                  {tab.label}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
