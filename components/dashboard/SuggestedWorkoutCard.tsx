import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SuggestedWorkoutCardProps {
  workout: string;
  onStart?: () => void;
}

export function SuggestedWorkoutCard({ workout, onStart }: SuggestedWorkoutCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Suggested Next Workout</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold mb-3">{workout}</div>
        <Button className="w-full" onClick={onStart}>
          Start Workout
        </Button>
      </CardContent>
    </Card>
  );
}