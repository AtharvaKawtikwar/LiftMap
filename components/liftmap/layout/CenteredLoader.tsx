import { PhoneShell } from '@/components/liftmap/layout/PhoneShell';

export function CenteredLoader({ label = 'Loading' }: { label?: string }) {
  return (
    <PhoneShell>
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-[#ff6b35]/35 border-t-[#ff6b35]" />
          <div className="text-sm text-[#888888]">{label}</div>
        </div>
      </div>
    </PhoneShell>
  );
}
