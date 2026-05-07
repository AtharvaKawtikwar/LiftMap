import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface VolumeCardProps {
  volume: number;
  visits: number;
  unit?: string;
}

export function VolumeCard({ volume, visits, unit = 'kg' }: VolumeCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Monthly Volume</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold mb-1">{volume.toLocaleString()} {unit}</div>
        <p className="text-sm text-muted-foreground">{visits} visits this month</p>
      </CardContent>
    </Card>
  );
}