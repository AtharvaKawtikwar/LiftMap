import type { ReactNode } from 'react';

type HeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
};

export function Header({ eyebrow, title, subtitle, right }: HeaderProps) {
  return (
    <div className="flex items-start justify-between gap-[14px]">
      <div className="flex-1">
        {eyebrow ? <div className="mb-1.5 text-[11px] font-black uppercase tracking-[1.2px] text-[#ff6b35]">{eyebrow}</div> : null}
        <h1 className="text-[32px] font-bold tracking-[-0.05em] text-white">{title}</h1>
        {subtitle ? <p className="mt-1.5 text-[14px] leading-5 text-[#888888]">{subtitle}</p> : null}
      </div>
      {right}
    </div>
  );
}
