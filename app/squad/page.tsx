import { Heart, Home, MessageCircle } from 'lucide-react';

import { PhoneShell } from '@/components/gymstreak/ui';

const feed = [
  { name: 'Sarah M.', initials: 'S', time: '2h ago', workout: 'Upper Body', minutes: 52, streak: 8, likes: 12, comments: 3 },
  { name: 'Mike T.', initials: 'M', time: '4h ago', workout: 'Cardio', minutes: 35, streak: 15, likes: 24, comments: 5 },
  { name: 'Emma K.', initials: 'E', time: '6h ago', workout: 'Leg Day', minutes: 48, streak: 20, likes: 31, comments: 7 },
  { name: 'You', initials: 'Y', time: 'Ready', workout: 'Check in next', minutes: 0, streak: 0, likes: 0, comments: 0 },
];

export default function SquadPage() {
  return (
    <PhoneShell activeTab="squad" className="px-5 pt-10">
      <h1 className="mb-7 text-[31px] font-black leading-none tracking-[-0.06em]">Squad Feed</h1>

      <section className="space-y-[18px]">
        {feed.map((item) => (
          <article
            key={`${item.name}-${item.time}`}
            className="rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex size-[54px] shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#ff9b3f] via-[#d3ce63] to-[#73ea7d] text-[18px] font-black text-white">
                {item.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[20px] font-black tracking-[-0.04em]">{item.name}</h2>
                    <span className="mt-2 inline-flex items-center rounded-full bg-[#2a140e] px-3 py-1 text-[12px] font-black text-[#ff6333]">
                      <span className="mr-1">♨</span> {item.streak || 1} days
                    </span>
                  </div>
                  <p className="text-[16px] text-[#b7beca]">{item.time}</p>
                </div>
              </div>
            </div>

            <h3 className="mt-7 text-[21px] font-black tracking-[-0.04em]">{item.workout}</h3>
            <p className="mt-3 text-[16px] text-[#b7beca]">
              {item.minutes ? `${item.minutes} min` : 'Tap'} <span className="mx-4">•</span>{' '}
              {item.minutes ? 'Just finished' : 'Start your own session'}
            </p>

            <div className="mt-5 flex items-center gap-7 text-[#b7beca]">
              <span className="flex items-center gap-2 text-[16px] font-bold">
                <Heart className="size-6" strokeWidth={2.2} />
                {item.likes}
              </span>
              <span className="flex items-center gap-2 text-[16px] font-bold">
                <MessageCircle className="size-6" strokeWidth={2.2} />
                {item.comments}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-7 rounded-[16px] border border-[#2a2a2a] bg-[#191919] p-6">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#2a2a2a] text-white">
            <Home className="size-6" />
          </div>
          <div>
            <h2 className="text-[18px] font-black">Your squad is warming up</h2>
            <p className="mt-1 text-[15px] text-[#b7beca]">
              Real friend invites can plug into this feed later.
            </p>
          </div>
        </div>
      </section>
    </PhoneShell>
  );
}
