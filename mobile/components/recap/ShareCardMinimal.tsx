import { LinearGradient } from 'expo-linear-gradient';
import { Flame, Hash, Timer, TrendingUp } from 'lucide-react-native';
import type { ReactNode } from 'react';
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
    <LinearGradient colors={[palette.surface, palette.card, palette.background]} style={styles.card}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <View style={styles.top}>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.handle}>@{name.split(' ')[0]?.toLowerCase() || 'liftmap'}</Text>
        </View>
        <View style={styles.logo}>
          <Text style={styles.logoText}>L</Text>
        </View>
      </View>

      <View>
        <Text style={styles.title}>{workoutTitle}</Text>
        <Text style={styles.focus}>{focus}</Text>
      </View>

      <View style={styles.statGrid}>
        <SmallStat icon={<Timer color={palette.textSecondary} size={18} />} label="Duration" value={`${durationMinutes} min`} />
        <SmallStat icon={<Flame color={palette.orange} size={18} />} label="Streak" value={streakLabel} />
      </View>

      <LinearGradient colors={[palette.orange, palette.orangeSoft]} style={styles.topLift}>
        <View style={styles.topLiftHeader}>
          <Text style={styles.topLiftLabel}>Top Lift</Text>
          <Hash color="rgba(255,255,255,0.84)" size={20} />
        </View>
        <Text style={styles.topLiftName}>{topLiftExercise || 'No lift yet'}</Text>
        <Text style={styles.topLiftValue}>{topLiftWeight || 0} kg</Text>
      </LinearGradient>

      <View style={styles.volumeRow}>
        <View style={styles.volumeLeft}>
          <TrendingUp color={palette.green} size={19} />
          <Text style={styles.volumeLabel}>Total Volume</Text>
        </View>
        <Text style={styles.volumeValue}>{Math.round(totalVolume).toLocaleString()} kg</Text>
      </View>

      <View style={styles.quoteBox}>
        <Text style={styles.quote}>{`"${quote}"`}</Text>
      </View>

      <Text style={styles.footer}>Created with LiftMap | {totalSets} sets</Text>
    </LinearGradient>
  );
}

function SmallStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <View style={styles.smallStat}>
      {icon}
      <Text style={styles.smallValue}>{value}</Text>
      <Text style={styles.smallLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: palette.border,
    borderRadius: 30,
    borderWidth: 2,
    height: 560,
    justifyContent: 'space-between',
    overflow: 'hidden',
    padding: 28,
    width: 315,
  },
  glowOne: {
    backgroundColor: 'rgba(255,107,53,0.12)',
    borderRadius: 140,
    height: 220,
    position: 'absolute',
    right: -90,
    top: -80,
    width: 220,
  },
  glowTwo: {
    backgroundColor: 'rgba(16,185,129,0.1)',
    borderRadius: 140,
    bottom: -90,
    height: 220,
    left: -90,
    position: 'absolute',
    width: 220,
  },
  top: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 30,
    fontWeight: '700',
  },
  handle: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    marginTop: 2,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: radius.lg,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  logoText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '700',
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 26,
    fontWeight: '700',
  },
  focus: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    marginTop: 5,
  },
  statGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  smallStat: {
    backgroundColor: 'rgba(10,10,10,0.58)',
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flex: 1,
    padding: 14,
  },
  smallValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  smallLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    marginTop: 2,
  },
  topLift: {
    borderRadius: radius.lg,
    padding: 18,
  },
  topLiftHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  topLiftLabel: {
    color: 'rgba(255,255,255,0.84)',
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  topLiftName: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 17,
    fontWeight: '700',
  },
  topLiftValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 40,
    fontWeight: '700',
    marginTop: 2,
  },
  volumeRow: {
    alignItems: 'center',
    backgroundColor: 'rgba(10,10,10,0.58)',
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
  },
  volumeLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  volumeLabel: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  volumeValue: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '700',
  },
  quoteBox: {
    borderLeftColor: palette.orange,
    borderLeftWidth: 3,
    paddingLeft: 12,
  },
  quote: {
    color: 'rgba(255,255,255,0.72)',
    fontFamily: typefaces.display,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  footer: {
    color: 'rgba(255,255,255,0.58)',
    fontFamily: typefaces.body,
    fontSize: 12,
    textAlign: 'center',
  },
});
