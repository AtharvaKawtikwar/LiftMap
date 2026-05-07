import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CostPerWorkoutCardProps {
  cost: number;
  currency?: string;
}

export function CostPerWorkoutCard({ cost, currency = 'Rs. ' }: CostPerWorkoutCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Cost per Workout</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{currency}{cost.toLocaleString()}</div>
        <p className="text-sm text-muted-foreground">average</p>
      </CardContent>
    </Card>
  );
}
