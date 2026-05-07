import { IndianRupee } from 'lucide-react-native';

import { StatBlock } from '@/components/common/StatBlock';
import { palette } from '@/src/theme';

type CostPerWorkoutCardProps = {
  value: number;
};

export function CostPerWorkoutCard({ value }: CostPerWorkoutCardProps) {
  return (
    <StatBlock
      icon={<IndianRupee color={palette.orange} size={16} />}
      label="Cost / Visit"
      subtext={value > 0 ? 'Membership value getting clearer' : 'Log a visit to calculate'}
      value={value > 0 ? `₹${Math.round(value)}` : '₹0'}
    />
  );
}
