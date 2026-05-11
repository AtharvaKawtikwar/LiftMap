'use client';

import type { Session, User } from '@supabase/supabase-js';
import { createContext, type PropsWithChildren, useCallback, useContext, useEffect, useState } from 'react';

import { demoProfile, mergeProfile } from '@/lib/liftmap/auth';
import type { Profile, ProfileInput } from '@/lib/liftmap/database';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isDemoMode: boolean;
  refreshProfile: (targetUserId?: string) => Promise<Profile | null>;
  signIn: (email: string, password: string) => Promise<Profile | null>;
  signUp: (input: { fullName: string; email: string; password: string }) => Promise<void>;
  signOut: () => Promise<void>;
  upsertProfile: (input: ProfileInput, userId?: string) => Promise<Profile | null>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(isSupabaseConfigured ? null : demoProfile);
  const [loading, setLoading] = useState(true);

  const user = session?.user ?? null;
  const isDemoMode = !isSupabaseConfigured;

  const refreshProfile = useCallback(async (targetUserId = session?.user.id) => {
    if (!supabase || !targetUserId) {
      setLoading(false);
      return profile;
    }

    const { data, error } = await supabase.from('profiles').select('*').eq('user_id', targetUserId).maybeSingle();

    if (error) {
      throw error;
    }

    setProfile(data);
    return data;
  }, [profile, session?.user.id]);

  async function upsertProfile(input: ProfileInput, targetUserId = session?.user.id) {
    if (!supabase || !targetUserId) {
      const nextProfile = mergeProfile(profile ?? demoProfile, input);
      setProfile(nextProfile);
      return nextProfile;
    }

    const { data, error } = await supabase
      .from('profiles')
      .upsert(
        {
          user_id: targetUserId,
          ...input,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' },
      )
      .select('*')
      .single();

    if (error) {
      throw error;
    }

    setProfile(data);
    return data;
  }

  async function signIn(email: string, password: string) {
    if (!supabase) {
      setProfile(demoProfile);
      return demoProfile;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      throw error;
    }

    setSession(data.session);

    if (data.user?.id) {
      return refreshProfile(data.user.id);
    }

    return null;
  }

  async function signUp({ fullName, email, password }: { fullName: string; email: string; password: string }) {
    if (!supabase) {
      setProfile(mergeProfile(demoProfile, { full_name: fullName || 'Atharva' }));
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (error) {
      throw error;
    }

    if (data.session) {
      setSession(data.session);
    }

    if (data.user && data.session) {
      await upsertProfile({ full_name: fullName }, data.user.id).catch(() => null);
    }
  }

  async function signOut() {
    if (supabase) {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }
    }

    setSession(null);
    setProfile(isSupabaseConfigured ? null : demoProfile);
  }

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      if (!supabase) {
        if (mounted) {
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase.auth.getSession();

      if (!mounted) {
        return;
      }

      if (!error) {
        setSession(data.session);
        if (data.session?.user.id) {
          await refreshProfile(data.session.user.id);
        }
      }

      setLoading(false);
    }

    bootstrap().catch(() => {
      if (mounted) {
        setLoading(false);
      }
    });

    if (!supabase) {
      return () => {
        mounted = false;
      };
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.user.id) {
        refreshProfile(nextSession.user.id).catch(() => null);
      } else if (isDemoMode) {
        setProfile(demoProfile);
      } else {
        setProfile(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [isDemoMode, refreshProfile]);

  const value: AuthContextValue = {
    session,
    user,
    profile,
    loading,
    isDemoMode,
    refreshProfile,
    signIn,
    signUp,
    signOut,
    upsertProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
}
