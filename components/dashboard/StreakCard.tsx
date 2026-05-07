import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StreakCardProps {
  streak: number;
  unit?: string;
}

export function StreakCard({ streak, unit = 'weeks' }: StreakCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{streak}</div>
        <p className="text-sm text-muted-foreground">{unit}</p>
      </CardContent>
    </Card>
  );
}