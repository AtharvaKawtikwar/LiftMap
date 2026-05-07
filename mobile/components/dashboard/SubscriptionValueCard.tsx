import { IndianRupee } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { calculateCostPerWorkout } from '@/lib/calculations';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type SubscriptionValueCardProps = {
  monthlyFee?: number | null;
  visitsThisMonth: number;
};

export function SubscriptionValueCard({ monthlyFee, visitsThisMonth }: SubscriptionValueCardProps) {
  const costPerWorkout = calculateCostPerWorkout(monthlyFee, visitsThisMonth);
  const visitsForTarget = monthlyFee && visitsThisMonth > 0 ? Math.ceil(monthlyFee / 250) : 0;
  const visitsToTarget = Math.max(0, visitsForTarget - visitsThisMonth);

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Membership Value</Text>
          <Text style={styles.title}>{costPerWorkout > 0 ? `₹${Math.round(costPerWorkout)}/workout` : 'Value starts today'}</Text>
        </View>
        <View style={styles.icon}>
          <IndianRupee color={palette.orange} size={20} />
        </View>
      </View>

      <View style={styles.row}>
        <ValuePill label="Visits" value={`${visitsThisMonth}`} />
        <ValuePill label="Monthly Fee" value={monthlyFee ? `₹${Math.round(monthlyFee)}` : 'Not set'} />
      </View>

      <Text style={styles.copy}>
        {visitsThisMonth > 0
          ? 'Your gym is getting cheaper every visit.'
          : 'Start your first workout to calculate gym value.'}
      </Text>
      {visitsThisMonth > 0 && monthlyFee ? (
        <Text style={styles.hint}>
          {visitsToTarget > 0 ? `${visitsToTarget} more visits can bring it below ₹250.` : 'You are already under ₹250 per workout.'}
        </Text>
      ) : null}
    </AppCard>
  );
}

function ValuePill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillLabel}>{label}</Text>
      <Text style={styles.pillValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.8,
    marginTop: 4,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: palette.surfaceWarm,
    borderColor: '#3b2618',
    borderRadius: radius.md,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    padding: spacing.md,
  },
  pillLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  pillValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 4,
  },
  copy: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 20,
  },
  hint: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: -6,
  },
});
