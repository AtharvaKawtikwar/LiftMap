import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface WeeklyProgressCardProps {
  current: number;
  target: number;
}

export function WeeklyProgressCard({ current, target }: WeeklyProgressCardProps) {
  const percentage = (current / target) * 100;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Weekly Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold mb-2">{current}/{target}</div>
        <p className="text-sm text-muted-foreground mb-3">workouts completed</p>
        <Progress value={percentage} className="h-2" />
      </CardContent>
    </Card>
  );
}