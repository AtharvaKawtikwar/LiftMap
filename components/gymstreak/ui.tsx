import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Dumbbell,
  Flame,
  Home,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react';

import { cn } from '@/lib/utils';

export type GymNavTab = 'home' | 'squad' | 'stats' | 'profile';

export const gymInputClass =
  'h-14 rounded-[16px] border-[#2d2d2d] bg-[#1c1c1c] px-4 text-[16px] font-medium text-white placeholder:text-[#9ca3af] focus-visible:border-[#ff6333] focus-visible:ring-[#ff6333]/20';

export const gymSelectClass =
  'h-14 w-full rounded-[16px] border-[#2d2d2d] bg-[#1c1c1c] px-4 text-[16px] font-medium text-white focus-visible:border-[#ff6333] focus-visible:ring-[#ff6333]/20';

export function PhoneShell({
  children,
  activeTab,
  showNav = true,
  className,
}: {
  children: ReactNode;
  activeTab?: GymNavTab;
  showNav?: boolean;
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-[#333] text-white">
      <main
        className={cn(
          'relative mx-auto min-h-screen w-full max-w-[430px] overflow-x-hidden bg-[#080808] px-5 pt-9',
          showNav ? 'pb-28' : 'pb-8',
          className
        )}
      >
        {children}
      </main>
      {showNav ? <BottomNav activeTab={activeTab} /> : null}
    </div>
  );
}

export function BrandMark({ size = 'lg' }: { size?: 'md' | 'lg' }) {
  const isLarge = size === 'lg';

  return (
    <div className="relative mx-auto w-fit">
      <div
        className={cn(
          'flex items-center justify-center rounded-full bg-linear-to-br from-[#ff9b3f] via-[#d3ce63] to-[#73ea7d] text-white',
          isLarge ? 'size-[90px]' : 'size-[72px]'
        )}
      >
        <Dumbbell className={isLarge ? 'size-11' : 'size-9'} strokeWidth={3} />
      </div>
      <div
        className={cn(
          'absolute -right-2 -top-2 flex items-center justify-center rounded-full bg-[#00f080] text-[#06120a]',
          isLarge ? 'size-9' : 'size-8'
        )}
      >
        <Flame className={isLarge ? 'size-5' : 'size-4'} strokeWidth={2.5} />
      </div>
    </div>
  );
}

export function PrimaryAction({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'flex h-16 w-full items-center justify-center rounded-[18px] bg-[#ff6333] text-[17px] font-black text-white shadow-[0_18px_36px_rgba(255,99,51,0.18)] transition hover:bg-[#ff7448] disabled:bg-[#963f22] disabled:text-white/45',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function FeatureRow({
  icon: Icon,
  title,
  description,
  tone = 'orange',
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  tone?: 'orange' | 'green';
}) {
  return (
    <div className="flex items-center gap-5">
      <div
        className={cn(
          'flex size-[54px] shrink-0 items-center justify-center rounded-[16px]',
          tone === 'green' ? 'bg-[#002a17] text-[#00f080]' : 'bg-[#2a140e] text-[#ff6333]'
        )}
      >
        <Icon className="size-7" strokeWidth={2.4} />
      </div>
      <div>
        <h3 className="text-[19px] font-black tracking-[-0.03em]">{title}</h3>
        <p className="mt-1 text-[16px] leading-snug text-[#b7beca]">{description}</p>
      </div>
    </div>
  );
}

export function StatTile({
  icon: Icon,
  value,
  label,
  gradient = false,
  tone = 'orange',
  className,
}: {
  icon: LucideIcon;
  value: string | number;
  label: string;
  gradient?: boolean;
  tone?: 'orange' | 'green';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6',
        gradient && 'border-0 bg-linear-to-br from-[#ff9b3f] via-[#c4c462] to-[#3eea71]',
        className
      )}
    >
      <div
        className={cn(
          'mb-4 flex size-11 items-center justify-center rounded-[13px]',
          gradient
            ? 'bg-transparent text-white'
            : tone === 'green'
              ? 'bg-[#002a17] text-[#00f080]'
              : 'bg-[#2a140e] text-[#ff6333]'
        )}
      >
        <Icon className="size-6" strokeWidth={2.4} />
      </div>
      <div className="text-[32px] font-black leading-none tracking-[-0.06em] text-white">
        {value}
      </div>
      <div className="mt-3 text-[14px] font-medium text-[#b7beca]">{label}</div>
    </div>
  );
}

export function MenuCard({
  icon: Icon,
  title,
  description,
  href,
  onClick,
  danger = false,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
}) {
  const content = (
    <>
      <div
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-[14px]',
          danger ? 'bg-[#4a1616] text-[#ff443f]' : 'bg-[#2a2a2a] text-white'
        )}
      >
        <Icon className="size-6" strokeWidth={2.4} />
      </div>
      <div className="min-w-0 flex-1">
        <div className={cn('text-[18px] font-black tracking-[-0.03em]', danger && 'text-[#ff443f]')}>
          {title}
        </div>
        {description ? (
          <div className="mt-1 truncate text-[15px] font-semibold text-[#aeb4bf]">{description}</div>
        ) : null}
      </div>
      <span className={cn('text-3xl leading-none', danger ? 'text-[#ff443f]' : 'text-[#a6a6a6]')}>
        ›
      </span>
    </>
  );

  const className = cn(
    'flex min-h-[88px] w-full items-center gap-4 rounded-[14px] border p-4 text-left transition',
    danger
      ? 'border-[#7a2424] bg-[#240c0d] hover:bg-[#2d1011]'
      : 'border-[#2a2a2a] bg-[#191919] hover:bg-[#1f1f1f]'
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}

export function ScreenTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-[31px] font-black leading-tight tracking-[-0.06em]">{title}</h1>
        {subtitle ? <p className="mt-1 text-[17px] text-[#b7beca]">{subtitle}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function LoadingScreen({ label }: { label: string }) {
  return (
    <PhoneShell showNav={false}>
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 text-center">
        <BrandMark size="md" />
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#b7beca]">{label}</p>
      </div>
    </PhoneShell>
  );
}

export function ErrorScreen({ message }: { message: string }) {
  return (
    <PhoneShell showNav={false}>
      <div className="flex min-h-[80vh] items-center justify-center">
        <p className="rounded-[16px] border border-[#7a2424] bg-[#240c0d] p-5 text-center font-bold text-[#ff8a84]">
          {message}
        </p>
      </div>
    </PhoneShell>
  );
}

function BottomNav({ activeTab }: { activeTab?: GymNavTab }) {
  const items = [
    { href: '/dashboard', label: 'Home', tab: 'home' as const, icon: Home },
    { href: '/squad', label: 'Squad', tab: 'squad' as const, icon: Users },
    { href: '/history', label: 'Stats', tab: 'stats' as const, icon: TrendingUp },
    { href: '/profile', label: 'Profile', tab: 'profile' as const, icon: UserRound },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] border-t border-[#242424] bg-[#171717] px-8 pb-5 pt-4">
      <div className="flex items-center justify-between">
        {items.map(({ href, label, tab, icon: Icon }) => {
          const active = activeTab === tab;

          return (
            <Link
              key={tab}
              href={href}
              className={cn(
                'flex min-w-14 flex-col items-center gap-1 text-[12px] font-bold transition',
                active ? 'text-[#ff6333]' : 'text-[#a3a3a3] hover:text-white'
              )}
            >
              <Icon className="size-6" strokeWidth={2.4} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
