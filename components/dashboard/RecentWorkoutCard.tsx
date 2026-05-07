import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface RecentWorkout {
  id: string;
  name: string;
  date: string;
  duration: string;
  volume: string;
}

interface RecentWorkoutCardProps {
  workouts: RecentWorkout[];
}

export function RecentWorkoutCard({ workouts }: RecentWorkoutCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Recent Workouts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {workouts.map((workout) => (
            <div key={workout.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <div className="font-medium">{workout.name}</div>
                <div className="text-sm text-muted-foreground">{workout.date}</div>
              </div>
              <div className="text-right text-sm">
                <div>{workout.duration}</div>
                <div className="text-muted-foreground">{workout.volume}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}