import Link from 'next/link';
import { Flame, Trophy, Users } from 'lucide-react';

import { BrandMark, FeatureRow, PhoneShell } from '@/components/gymstreak/ui';

export default function Home() {
  return (
    <PhoneShell showNav={false} className="px-7 pb-8 pt-[122px]">
      <section className="text-center">
        <BrandMark />
        <h1 className="mt-11 text-[40px] font-black leading-none tracking-[-0.06em]">
          GymStreak
        </h1>
        <p className="mx-auto mt-7 max-w-[330px] text-[21px] leading-[1.42] text-[#b7beca]">
          Turn every workout into a shareable moment
        </p>
      </section>

      <section className="mt-11 space-y-7">
        <FeatureRow
          icon={Flame}
          title="Build Your Streak"
          description="Track your consistency and watch your fire grow"
        />
        <FeatureRow
          icon={Users}
          title="Join Your Squad"
          description="Stay accountable with friends who push you"
          tone="green"
        />
        <FeatureRow
          icon={Trophy}
          title="Share Your Wins"
          description="Beautiful workout cards ready for your story"
        />
      </section>

      <section className="mt-10">
        <Link
          href="/auth/signup"
          className="flex h-16 w-full items-center justify-center rounded-[18px] bg-[#ff6333] text-[17px] font-black text-white shadow-[0_18px_36px_rgba(255,99,51,0.18)] transition hover:bg-[#ff7448]"
        >
          Get Started
        </Link>
        <p className="mt-6 text-center text-[15px] font-bold text-[#b7beca]">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-[#ff6333]">
            Log in
          </Link>
        </p>
      </section>
    </PhoneShell>
  );
}
