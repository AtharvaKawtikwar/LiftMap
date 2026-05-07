import { WorkoutExercise, WorkoutType } from '@/types/workout';
import { getEnvVar } from './supabase/env';

export interface WorkoutRecapInput {
  workoutType: WorkoutType;
  durationMinutes: number;
  totalVolume: number;
  totalSets: number;
  muscleSummary: Record<string, number>;
  exercises: WorkoutExercise[];
}

interface WorkoutRecapOutput {
  recap: string;
  caption: string;
  nextSuggestion: string;
}

const FALLBACK_RECAP: WorkoutRecapOutput = {
  recap: 'Great workout! You crushed it today. Keep up the momentum!',
  caption: 'Another solid session in the books. #LiftMap #FitnessJourney',
  nextSuggestion: 'Rest and recover, then hit your next workout hard!',
};

export async function generateWorkoutRecap(input: WorkoutRecapInput): Promise<WorkoutRecapOutput> {
  try {
    const apiKey = getEnvVar('GEMINI_API_KEY');

    const prompt = `Generate a motivational workout recap. Keep it short and encouraging.

Input:
- Workout Type: ${input.workoutType.replace('_', ' ')}
- Duration: ${input.durationMinutes} minutes
- Total Volume: ${input.totalVolume} kg
- Total Sets: ${input.totalSets}
- Muscle Groups: ${Object.entries(input.muscleSummary)
  .filter(([, sets]) => sets > 0)
  .map(([muscle, sets]) => `${muscle} (${sets} sets)`)
  .join(', ')}
- Exercises: ${input.exercises.map((ex) => `${ex.exercise_name} (${ex.sets}x${ex.reps})`).join(', ')}

Return JSON with:
{
  "recap": "2-3 sentence motivational summary",
  "caption": "Instagram-style caption",
  "nextSuggestion": "Brief suggestion for next workout"
}

Important: No medical advice, keep motivational tone, short output.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error('No response from Gemini');
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          recap: parsed.recap || FALLBACK_RECAP.recap,
          caption: parsed.caption || FALLBACK_RECAP.caption,
          nextSuggestion: parsed.nextSuggestion || FALLBACK_RECAP.nextSuggestion,
        };
      } catch (parseError) {
        console.error('Failed to parse Gemini response:', parseError);
      }
    }

    return FALLBACK_RECAP;
  } catch (error) {
    console.error('Gemini API failed, using fallback:', error);
    return FALLBACK_RECAP;
  }
}
