'use client';

import Link from 'next/link';
import { Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { BrandMark, PhoneShell, PrimaryAction } from '@/components/gymstreak/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push('/dashboard');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PhoneShell showNav={false} className="px-[14px] pt-[102px]">
      <BrandMark size="md" />

      <section className="mt-7 text-center">
        <h1 className="text-[34px] font-black leading-none tracking-[-0.06em]">Welcome Back</h1>
        <p className="mt-4 text-[17px] text-[#b7beca]">Let&apos;s keep that streak alive</p>
      </section>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-11 space-y-5">
        <div>
          <Label htmlFor="email" className="mb-3 block text-[14px] font-black text-[#b7beca]">
            Email
          </Label>
          <div className="relative">
            <Mail className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-[#a6a6a6]" />
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="h-14 rounded-[16px] border-[#2d2d2d] bg-[#1c1c1c] pl-[54px] text-[16px] font-medium text-white placeholder:text-[#9ca3af] focus-visible:border-[#ff6333] focus-visible:ring-[#ff6333]/20"
            />
          </div>
          {errors.email ? (
            <p className="mt-2 text-sm font-bold text-[#ff7b65]">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="password" className="mb-3 block text-[14px] font-black text-[#b7beca]">
            Password
          </Label>
          <div className="relative">
            <Lock className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-[#a6a6a6]" />
            <Input
              id="password"
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="h-14 rounded-[16px] border-[#2d2d2d] bg-[#1c1c1c] pl-[54px] text-[16px] font-medium text-white placeholder:text-[#9ca3af] focus-visible:border-[#ff6333] focus-visible:ring-[#ff6333]/20"
            />
          </div>
          {errors.password ? (
            <p className="mt-2 text-sm font-bold text-[#ff7b65]">{errors.password.message}</p>
          ) : null}
        </div>

        <div className="text-right">
          <Link href="/auth/signup" className="text-[15px] font-black text-[#ff6333]">
            Forgot password?
          </Link>
        </div>

        {error ? (
          <p className="rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
            {error}
          </p>
        ) : null}

        <PrimaryAction type="submit" disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </PrimaryAction>
      </form>

      <div className="mt-14 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#2d2d2d]" />
        <p className="text-[16px] text-[#b7beca]">Or continue with</p>
        <div className="h-px flex-1 bg-[#2d2d2d]" />
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <button className="h-14 rounded-[16px] border border-[#2d2d2d] bg-transparent text-[17px] font-black text-white">
          Google
        </button>
        <button className="h-14 rounded-[16px] border border-[#2d2d2d] bg-transparent text-[17px] font-black text-white">
          Apple
        </button>
      </div>

      <p className="mt-11 text-center text-[15px] font-bold text-[#b7beca]">
        Don&apos;t have an account?{' '}
        <Link href="/auth/signup" className="text-[#ff6333]">
          Sign up
        </Link>
      </p>
    </PhoneShell>
  );
}
