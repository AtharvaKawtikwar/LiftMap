import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { defaultQuote } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type ShareCardMinimalProps = {
  name: string;
  workoutTitle: string;
  durationMinutes: number;
  topLiftWeight: number;
  topLiftExercise: string;
  totalVolume: number;
  totalSets: number;
  streakLabel: string;
  focus: string;
  quote?: string;
};

export function ShareCardMinimal({
  name,
  workoutTitle,
  durationMinutes,
  topLiftWeight,
  topLiftExercise,
  totalVolume,
  totalSets,
  streakLabel,
  focus,
  quote = defaultQuote,
}: ShareCardMinimalProps) {
  return (
    <LinearGradient colors={['#21140C', '#111111', '#050505']} style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.brand}>LIFTMAP</Text>
        <Text style={styles.streak}>{streakLabel}</Text>
      </View>
      <View>
        <Text style={styles.kicker}>SESSION COMPLETE</Text>
        <Text style={styles.title}>{workoutTitle}</Text>
        <Text style={styles.meta}>
          {name} | {durationMinutes} min | Focus: {focus}
        </Text>
      </View>
      <View style={styles.grid}>
        <BigStat label="Volume" value={`${Math.round(totalVolume).toLocaleString()}`} suffix="kg" />
        <BigStat label="Top Lift" value={`${topLiftWeight || 0}`} suffix="kg" subtext={topLiftExercise || 'No lift yet'} />
        <BigStat label="Sets" value={`${totalSets}`} suffix="total" />
      </View>
      <View style={styles.quoteBox}>
        <Text style={styles.quote}>&quot;{quote}&quot;</Text>
      </View>
      <Text style={styles.footer}>Built one visit at a time.</Text>
    </LinearGradient>
  );
}

function BigStat({ label, value, suffix, subtext }: { label: string; value: string; suffix: string; subtext?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statSuffix}>{suffix}</Text>
      {subtext ? <Text style={styles.statSubtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 34,
    height: 560,
    justifyContent: 'space-between',
    overflow: 'hidden',
    padding: 24,
    width: 315,
  },
  top: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  brand: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
  },
  streak: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
  },
  kicker: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1.4,
    lineHeight: 42,
    marginTop: 6,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  grid: {
    gap: spacing.sm,
  },
  stat: {
    backgroundColor: 'rgba(24,24,27,0.86)',
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: 14,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 33,
    fontWeight: '900',
    letterSpacing: -1,
  },
  statSuffix: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    marginTop: -2,
  },
  statSubtext: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 5,
  },
  quoteBox: {
    borderLeftColor: palette.orange,
    borderLeftWidth: 3,
    paddingLeft: 14,
  },
  quote: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 26,
  },
  footer: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '800',
  },
});
