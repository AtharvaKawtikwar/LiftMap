import { WorkoutSession } from '@/types/workout';

interface WorkoutStatsProps {
  session: WorkoutSession;
}

export function WorkoutStats({ session }: WorkoutStatsProps) {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="text-center">
        <div className="text-2xl font-bold">{session.workout_type.replace('_', ' ')}</div>
        <div className="text-sm text-muted-foreground">Workout Type</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold">{formatDuration(session.duration_minutes || 0)}</div>
        <div className="text-sm text-muted-foreground">Duration</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold">{(session.total_volume || 0).toLocaleString()}</div>
        <div className="text-sm text-muted-foreground">Total Volume</div>
      </div>
      <div className="text-center col-span-3">
        <div className="text-2xl font-bold">{session.total_sets || 0}</div>
        <div className="text-sm text-muted-foreground">Total Sets</div>
      </div>
    </div>
  );
}