import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type WorkoutSummaryBarProps = {
  totalVolume: number;
  totalSets: number;
  onFinish: () => void;
  loading?: boolean;
};

export function WorkoutSummaryBar({ totalVolume, totalSets, onFinish, loading }: WorkoutSummaryBarProps) {
  return (
    <View style={styles.bar}>
      <View style={styles.stats}>
        <View>
          <Text style={styles.label}>Volume</Text>
          <Text style={styles.value}>{Math.round(totalVolume).toLocaleString()} kg</Text>
        </View>
        <View>
          <Text style={styles.label}>Sets</Text>
          <Text style={styles.value}>{totalSets}</Text>
        </View>
      </View>
      <AppButton title="Finish Workout" loading={loading} onPress={onFinish} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.xl,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
  label: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  value: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 3,
  },
  button: {
    width: '100%',
  },
});
