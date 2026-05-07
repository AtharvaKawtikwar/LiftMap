import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

import { defaultQuote } from '@/lib/constants';
import { palette, radius, spacing, typefaces } from '@/src/theme';

type ShareCardPhotoProps = {
  photoUri?: string | null;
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

export function ShareCardPhoto({
  photoUri,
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
}: ShareCardPhotoProps) {
  const content = (
    <LinearGradient colors={['rgba(0,0,0,0.18)', 'rgba(0,0,0,0.42)', 'rgba(0,0,0,0.96)']} style={styles.overlay}>
      <View style={styles.brandRow}>
        <Text style={styles.brand}>LIFTMAP</Text>
        <Text style={styles.streak}>{streakLabel}</Text>
      </View>
      <View style={styles.heroCopy}>
        <Text style={styles.kicker}>{"TODAY'S LIFTMAP"}</Text>
        <Text style={styles.title}>{workoutTitle}</Text>
        <Text style={styles.meta}>
          {name} | {durationMinutes} min
        </Text>
      </View>
      <View style={styles.statGrid}>
        <ShareStat label="Top Lift" value={`${topLiftWeight || 0} kg`} subtext={topLiftExercise || 'No lift yet'} />
        <ShareStat label="Volume" value={`${Math.round(totalVolume).toLocaleString()} kg`} />
        <ShareStat label="Sets" value={`${totalSets}`} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.focus}>Focus: {focus}</Text>
        <Text style={styles.quote}>&quot;{quote}&quot;</Text>
      </View>
    </LinearGradient>
  );

  if (photoUri) {
    return (
      <ImageBackground source={{ uri: photoUri }} imageStyle={styles.image} style={styles.card}>
        {content}
      </ImageBackground>
    );
  }

  return (
    <LinearGradient colors={['#2b170d', '#0b0b0c', '#050505']} style={styles.card}>
      {content}
    </LinearGradient>
  );
}

function ShareStat({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      {subtext ? <Text style={styles.statSubtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.background,
    borderRadius: 34,
    height: 560,
    overflow: 'hidden',
    width: 315,
  },
  image: {
    borderRadius: 34,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
  },
  brandRow: {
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
    backgroundColor: 'rgba(34,197,94,0.18)',
    borderColor: 'rgba(34,197,94,0.45)',
    borderRadius: 999,
    borderWidth: 1,
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  heroCopy: {
    gap: 5,
  },
  kicker: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: -1.2,
    lineHeight: 40,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '700',
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  stat: {
    backgroundColor: 'rgba(24,24,27,0.78)',
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.lg,
    borderWidth: 1,
    minWidth: '47%',
    padding: 12,
  },
  statLabel: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 4,
  },
  statSubtext: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
  },
  footer: {
    gap: 8,
  },
  focus: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
  quote: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 19,
    fontWeight: '900',
    lineHeight: 25,
  },
});
