'use client';

import { createContext, type PropsWithChildren, useCallback, useContext, useState } from 'react';

import {
  calculateExerciseVolume,
  calculateTopLift,
  calculateTotalSets,
  calculateTotalVolume,
} from '@/lib/liftmap/calculations';
import { supabase } from '@/lib/supabase/client';
import type { MuscleGroup, WorkoutExercise, WorkoutSessionWithExercises, WorkoutType } from '@/lib/liftmap/types';

import { useAuth } from './AuthContext';

type AddExerciseInput = {
  exerciseName: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weight: number;
};

type ExerciseGroupInput = {
  exerciseName: string;
  muscleGroup: MuscleGroup;
};

type WorkoutContextValue = {
  activeSessions: Record<string, WorkoutSessionWithExercises>;
  completedSessions: WorkoutSessionWithExercises[];
  startWorkout: (workoutType: WorkoutType) => Promise<string>;
  addExercise: (sessionId: string, input: AddExerciseInput) => Promise<void>;
  deleteExerciseGroup: (sessionId: string, input: ExerciseGroupInput) => Promise<void>;
  finishWorkout: (sessionId: string) => Promise<WorkoutSessionWithExercises>;
  getSession: (sessionId: string) => WorkoutSessionWithExercises | undefined;
  recordShareCard: (sessionId: string, url: string) => Promise<void>;
  loadCompletedSessions: () => Promise<void>;
};

const WorkoutContext = createContext<WorkoutContextValue | undefined>(undefined);

function makeLocalId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeSession(row: {
  id: string;
  workout_type: WorkoutType;
  started_at: string;
  ended_at: string | null;
  duration_minutes: number | null;
  total_volume: number | null;
  total_sets: number | null;
  top_lift_weight: number | null;
  top_lift_exercise: string | null;
  status: string | null;
  ai_recap: string | null;
  ai_caption: string | null;
  workout_photo_url: string | null;
  share_card_url: string | null;
}): WorkoutSessionWithExercises {
  return {
    id: row.id,
    workoutType: row.workout_type,
    startedAt: row.started_at,
    endedAt: row.ended_at,
    durationMinutes: row.duration_minutes ?? 0,
    totalVolume: row.total_volume ?? 0,
    totalSets: row.total_sets ?? 0,
    topLiftWeight: row.top_lift_weight ?? 0,
    topLiftExercise: row.top_lift_exercise,
    status: (row.status as 'active' | 'completed' | 'cancelled') ?? 'completed',
    aiRecap: row.ai_recap,
    aiCaption: row.ai_caption,
    workoutPhotoUrl: row.workout_photo_url,
    shareCardUrl: row.share_card_url,
    exercises: [],
  };
}

export function WorkoutProvider({ children }: PropsWithChildren) {
  const { user } = useAuth();
  const [activeSessions, setActiveSessions] = useState<Record<string, WorkoutSessionWithExercises>>({});
  const [completedSessions, setCompletedSessions] = useState<WorkoutSessionWithExercises[]>([]);

  const loadCompletedSessions = useCallback(async () => {
    if (!supabase || !user) {
      return;
    }

    const { data, error } = await supabase
      .from('workout_sessions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'completed')
      .order('ended_at', { ascending: false })
      .limit(50);

    if (error) {
      throw error;
    }

    setCompletedSessions((data ?? []).map(normalizeSession));
  }, [user]);

  async function startWorkout(workoutType: WorkoutType) {
    const localSession: WorkoutSessionWithExercises = {
      id: makeLocalId('local-session'),
      workoutType,
      startedAt: new Date().toISOString(),
      endedAt: null,
      durationMinutes: 0,
      totalVolume: 0,
      totalSets: 0,
      topLiftWeight: 0,
      topLiftExercise: null,
      status: 'active',
      exercises: [],
    };

    let session = localSession;

    if (supabase && user) {
      const { data, error } = await supabase
        .from('workout_sessions')
        .insert({
          user_id: user.id,
          workout_type: workoutType,
          started_at: localSession.startedAt,
          status: 'active',
        })
        .select('*')
        .single();

      if (error) {
        throw error;
      }

      session = normalizeSession(data);
    }

    setActiveSessions((sessions) => ({ ...sessions, [session.id]: session }));
    return session.id;
  }

  async function addExercise(sessionId: string, input: AddExerciseInput) {
    const volume = calculateExerciseVolume(input.sets, input.reps, input.weight);
    const exercise: WorkoutExercise = {
      id: makeLocalId('exercise'),
      exerciseName: input.exerciseName,
      muscleGroup: input.muscleGroup,
      sets: input.sets,
      reps: input.reps,
      weight: input.weight,
      volume,
    };

    setActiveSessions((sessions) => {
      const session = sessions[sessionId];

      if (!session) {
        return sessions;
      }

      return {
        ...sessions,
        [sessionId]: {
          ...session,
          exercises: [...session.exercises, exercise],
        },
      };
    });

    if (supabase && user && !sessionId.startsWith('local-session')) {
      const { error } = await supabase.from('workout_exercises').insert({
        session_id: sessionId,
        user_id: user.id,
        exercise_name: exercise.exerciseName,
        muscle_group: exercise.muscleGroup,
        sets: exercise.sets,
        reps: exercise.reps,
        weight: exercise.weight,
        volume: exercise.volume,
      });

      if (error) {
        throw error;
      }
    }
  }

  async function deleteExerciseGroup(sessionId: string, input: ExerciseGroupInput) {
    if (supabase && user && !sessionId.startsWith('local-session')) {
      const { error } = await supabase
        .from('workout_exercises')
        .delete()
        .eq('session_id', sessionId)
        .eq('user_id', user.id)
        .eq('exercise_name', input.exerciseName)
        .eq('muscle_group', input.muscleGroup);

      if (error) {
        throw error;
      }
    }

    setActiveSessions((sessions) => {
      const session = sessions[sessionId];

      if (!session) {
        return sessions;
      }

      return {
        ...sessions,
        [sessionId]: {
          ...session,
          exercises: session.exercises.filter(
            (exercise) => exercise.exerciseName !== input.exerciseName || exercise.muscleGroup !== input.muscleGroup,
          ),
        },
      };
    });
  }

  async function finishWorkout(sessionId: string) {
    let session = activeSessions[sessionId];

    if (!session && supabase && user) {
      const { data: sessionRow, error: sessionError } = await supabase
        .from('workout_sessions')
        .select('*')
        .eq('id', sessionId)
        .eq('user_id', user.id)
        .single();

      if (sessionError) {
        throw sessionError;
      }

      const { data: exercises, error: exerciseError } = await supabase
        .from('workout_exercises')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });

      if (exerciseError) {
        throw exerciseError;
      }

      session = {
        ...normalizeSession(sessionRow),
        exercises: (exercises ?? []).map((row) => ({
          id: row.id,
          exerciseName: row.exercise_name,
          muscleGroup: row.muscle_group,
          sets: row.sets,
          reps: row.reps,
          weight: row.weight,
          volume: row.volume,
        })),
      };
    }

    if (!session) {
      throw new Error('Workout session was not found.');
    }

    const endedAt = new Date().toISOString();
    const durationMinutes = Math.max(1, Math.round((new Date(endedAt).getTime() - new Date(session.startedAt).getTime()) / 60000));
    const totalVolume = calculateTotalVolume(session.exercises);
    const totalSets = calculateTotalSets(session.exercises);
    const topLift = calculateTopLift(session.exercises);
    const completed: WorkoutSessionWithExercises = {
      ...session,
      endedAt,
      durationMinutes,
      totalVolume,
      totalSets,
      topLiftWeight: topLift.weight,
      topLiftExercise: topLift.exerciseName,
      status: 'completed',
      aiRecap: 'You showed up, stacked honest work, and turned another gym visit into visible momentum.',
      aiCaption: 'Showed up. Put in the work.',
    };

    setActiveSessions((sessions) => {
      const next = { ...sessions };
      delete next[sessionId];
      return next;
    });
    setCompletedSessions((sessions) => [completed, ...sessions.filter((item) => item.id !== sessionId)]);

    if (supabase && user && !sessionId.startsWith('local-session')) {
      try {
        const baseUpdate = {
          status: 'completed',
          ended_at: endedAt,
          duration_minutes: durationMinutes,
          total_volume: totalVolume,
          total_sets: totalSets,
          top_lift_weight: topLift.weight,
        };

        const { error } = await supabase
          .from('workout_sessions')
          .update({
            ...baseUpdate,
            top_lift_exercise: topLift.exerciseName,
            ai_recap: completed.aiRecap,
            ai_caption: completed.aiCaption,
          })
          .eq('id', sessionId)
          .eq('user_id', user.id);

        if (error) {
          await supabase.from('workout_sessions').update(baseUpdate).eq('id', sessionId).eq('user_id', user.id);
        }
      } catch {
        // Keep the finish flow moving even when remote sync is unavailable.
      }
    }

    return completed;
  }

  function getSession(sessionId: string) {
    return activeSessions[sessionId] ?? completedSessions.find((session) => session.id === sessionId);
  }

  async function recordShareCard(sessionId: string, url: string) {
    setCompletedSessions((sessions) =>
      sessions.map((session) => (session.id === sessionId ? { ...session, shareCardUrl: url } : session)),
    );

    if (supabase && user && !sessionId.startsWith('local-session')) {
      await supabase
        .from('workout_sessions')
        .update({ share_card_url: url })
        .eq('id', sessionId)
        .eq('user_id', user.id);
      await supabase.from('share_cards').insert({
        user_id: user.id,
        session_id: sessionId,
        image_url: url,
        card_type: 'photo',
        caption: 'Showed up. Put in the work.',
      });
    }
  }

  const value: WorkoutContextValue = {
    activeSessions,
    completedSessions,
    startWorkout,
    addExercise,
    deleteExerciseGroup,
    finishWorkout,
    getSession,
    recordShareCard,
    loadCompletedSessions,
  };

  return <WorkoutContext.Provider value={value}>{children}</WorkoutContext.Provider>;
}

export function useWorkout() {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw new Error('useWorkout must be used inside WorkoutProvider.');
  }

  return context;
}
