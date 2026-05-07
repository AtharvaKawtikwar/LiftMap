import { Flame } from 'lucide-react-native';

import { StatBlock } from '@/components/common/StatBlock';
import { palette } from '@/src/theme';

type StreakCardProps = {
  streak: number;
};

export function StreakCard({ streak }: StreakCardProps) {
  return (
    <StatBlock
      icon={<Flame color={palette.green} size={16} />}
      label="Streak"
      subtext={streak > 0 ? 'Keep the chain alive' : 'Start today'}
      value={`${streak}d`}
    />
  );
}
