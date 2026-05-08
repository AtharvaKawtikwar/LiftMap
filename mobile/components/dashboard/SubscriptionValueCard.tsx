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
        <View style={styles.icon}>
          <IndianRupee color={palette.green} size={22} />
        </View>
        <View style={styles.copyWrap}>
          <Text style={styles.label}>Membership value</Text>
          <Text style={styles.title}>{costPerWorkout > 0 ? `₹${Math.round(costPerWorkout)}/workout` : 'Value starts today'}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <ValuePill label="Visits" value={`${visitsThisMonth}`} />
        <ValuePill label="Monthly fee" value={monthlyFee ? `₹${Math.round(monthlyFee)}` : 'Not set'} />
      </View>

      <Text style={styles.note}>{visitsThisMonth > 0 ? 'Your gym is getting cheaper every visit.' : 'Start your first workout to calculate gym value.'}</Text>
      {visitsThisMonth > 0 && monthlyFee ? (
        <Text style={styles.hint}>{visitsToTarget > 0 ? `${visitsToTarget} more visits can bring it below ₹250.` : 'You are already under ₹250 per workout.'}</Text>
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
    gap: spacing.md,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: palette.border,
    borderRadius: radius.md,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  copyWrap: {
    flex: 1,
  },
  label: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    backgroundColor: palette.background,
    borderRadius: radius.md,
    flex: 1,
    padding: spacing.md,
  },
  pillLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
  },
  pillValue: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
  note: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  hint: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
  },
});
