'use client';

import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/lib/liftmap/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabaseEnvError =
  'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. The web app will continue in demo mode until both are added.';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let browserClient: ReturnType<typeof createClient<Database>> | null = null;

export const supabase =
  isSupabaseConfigured
    ? (() => {
        if (!browserClient) {
          browserClient = createClient<Database>(supabaseUrl!, supabaseAnonKey!, {
            auth: {
              autoRefreshToken: true,
              persistSession: true,
              detectSessionInUrl: true,
            },
          });
        }

        return browserClient;
      })()
    : null;

export function requireSupabaseClient() {
  if (!supabase) {
    throw new Error(supabaseEnvError);
  }

  return supabase;
}
