import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateWorkoutRecap } from '@/lib/ai';
import { createClient } from '@/lib/supabase/server';
import {
  calculateMuscleSummary,
  calculateTotalSets,
  calculateTotalVolume,
} from '@/lib/workout-calculations';
import { WorkoutExercise, WorkoutSession } from '@/types/workout';

const recapRequestSchema = z.object({
  sessionId: z.string().uuid(),
});

export async function POST(request: NextRequest) {
  try {
    const body = recapRequestSchema.safeParse(await request.json());

    if (!body.success) {
      return NextResponse.json({ error: 'Invalid session id' }, { status: 400 });
    }

    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: session, error: sessionError } = await supabase
      .from('workout_sessions')
      .select('*')
      .eq('id', body.data.sessionId)
      .eq('user_id', user.id)
      .single();

    if (sessionError || !session) {
      return NextResponse.json({ error: 'Workout session not found' }, { status: 404 });
    }

    const { data: exercises, error: exercisesError } = await supabase
      .from('workout_exercises')
      .select('*')
      .eq('session_id', session.id)
      .order('id');

    if (exercisesError) {
      return NextResponse.json({ error: 'Failed to load exercises' }, { status: 500 });
    }

    const workoutSession = session as WorkoutSession;
    const workoutExercises = (exercises || []) as WorkoutExercise[];
    const totalVolume = workoutSession.total_volume ?? calculateTotalVolume(workoutExercises);
    const totalSets = workoutSession.total_sets ?? calculateTotalSets(workoutExercises);
    const recap = await generateWorkoutRecap({
      workoutType: workoutSession.workout_type,
      durationMinutes: workoutSession.duration_minutes ?? 0,
      totalVolume,
      totalSets,
      muscleSummary: calculateMuscleSummary(workoutExercises),
      exercises: workoutExercises,
    });

    await supabase
      .from('workout_sessions')
      .update({
        ai_recap: recap.recap,
        ai_caption: recap.caption,
      })
      .eq('id', workoutSession.id)
      .eq('user_id', user.id);

    return NextResponse.json(recap);
  } catch (error) {
    console.error('AI recap generation failed:', error);
    return NextResponse.json(
      { error: 'Failed to generate workout recap' },
      { status: 500 }
    );
  }
}
