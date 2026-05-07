'use client';

import Link from 'next/link';
import { Lock, Mail, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { BrandMark, PhoneShell, PrimaryAction } from '@/components/gymstreak/ui';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

const signupSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.full_name,
          },
        },
      });

      if (error) {
        setError(error.message);
      } else {
        router.push('/onboarding');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PhoneShell showNav={false} className="px-[14px] pt-[78px]">
      <BrandMark size="md" />

      <section className="mt-7 text-center">
        <h1 className="text-[34px] font-black leading-none tracking-[-0.06em]">Create Account</h1>
        <p className="mt-4 text-[17px] text-[#b7beca]">Start building your streak today</p>
      </section>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
        <div>
          <Label htmlFor="full_name" className="mb-3 block text-[14px] font-black text-[#b7beca]">
            Full Name
          </Label>
          <div className="relative">
            <UserRound className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-[#a6a6a6]" />
            <Input
              id="full_name"
              type="text"
              {...register('full_name')}
              placeholder="Alex Johnson"
              className="h-14 rounded-[16px] border-[#2d2d2d] bg-[#1c1c1c] pl-[54px] text-[16px] font-medium text-white placeholder:text-[#9ca3af] focus-visible:border-[#ff6333] focus-visible:ring-[#ff6333]/20"
            />
          </div>
          {errors.full_name ? (
            <p className="mt-2 text-sm font-bold text-[#ff7b65]">{errors.full_name.message}</p>
          ) : null}
        </div>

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

        {error ? (
          <p className="rounded-[14px] border border-[#7a2424] bg-[#240c0d] p-3 text-center text-sm font-bold text-[#ff8a84]">
            {error}
          </p>
        ) : null}

        <PrimaryAction type="submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Sign Up'}
        </PrimaryAction>
      </form>

      <p className="mt-10 text-center text-[15px] font-bold text-[#b7beca]">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-[#ff6333]">
          Log in
        </Link>
      </p>
    </PhoneShell>
  );
}
