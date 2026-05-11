import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { palette } from '@/src/theme';

type WorkoutSummaryBarProps = {
  totalVolume: number;
  totalSets: number;
  onFinish: () => void;
  loading?: boolean;
};

export function WorkoutSummaryBar({ onFinish, loading }: WorkoutSummaryBarProps) {
  return (
    <View style={styles.bar}>
      <AppButton title="Finish Workout" loading={loading} onPress={onFinish} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignSelf: 'center',
    backgroundColor: palette.background,
    borderColor: palette.border,
    borderTopWidth: 2,
    gap: 12,
    maxWidth: 448,
    paddingBottom: 16,
    paddingHorizontal: 24,
    paddingTop: 14,
    width: '100%',
  },
  button: {
    minHeight: 56,
    width: '100%',
  },
});
