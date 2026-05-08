import { LinearGradient } from 'expo-linear-gradient';
import { Hash, TrendingUp } from 'lucide-react-native';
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
    <LinearGradient colors={['rgba(0,0,0,0.12)', 'rgba(0,0,0,0.44)', 'rgba(0,0,0,0.96)']} style={styles.overlay}>
      <View style={styles.top}>
        <Text style={styles.brand}>LIFTMAP</Text>
        <Text style={styles.streak}>{streakLabel}</Text>
      </View>

      <View style={styles.middle}>
        <Text style={styles.kicker}>{"TODAY'S LIFTMAP"}</Text>
        <Text style={styles.title}>{workoutTitle}</Text>
        <Text style={styles.meta}>
          {name} | {durationMinutes} min | {totalSets} sets
        </Text>
      </View>

      <View style={styles.bottom}>
        <LinearGradient colors={[palette.orange, palette.orangeSoft]} style={styles.topLift}>
          <View style={styles.topLiftHeader}>
            <Text style={styles.topLiftLabel}>Top Lift</Text>
            <Hash color="rgba(255,255,255,0.82)" size={18} />
          </View>
          <Text style={styles.topLiftName}>{topLiftExercise || 'No lift yet'}</Text>
          <Text style={styles.topLiftValue}>{topLiftWeight || 0} kg</Text>
        </LinearGradient>

        <View style={styles.volumeRow}>
          <View style={styles.volumeLeft}>
            <TrendingUp color={palette.green} size={18} />
            <Text style={styles.volumeLabel}>Total Volume</Text>
          </View>
          <Text style={styles.volumeValue}>{Math.round(totalVolume).toLocaleString()} kg</Text>
        </View>

        <Text style={styles.focus}>Focus: {focus}</Text>
        <Text style={styles.quote}>{`"${quote}"`}</Text>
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
    <LinearGradient colors={[palette.surface, palette.card, palette.background]} style={styles.card}>
      {content}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.background,
    borderRadius: 30,
    height: 560,
    overflow: 'hidden',
    width: 315,
  },
  image: {
    borderRadius: 30,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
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
    fontWeight: '700',
    letterSpacing: 2,
  },
  streak: {
    backgroundColor: 'rgba(16,185,129,0.16)',
    borderColor: 'rgba(16,185,129,0.34)',
    borderRadius: radius.pill,
    borderWidth: 1,
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  middle: {
    gap: 6,
  },
  kicker: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: -1.2,
    lineHeight: 40,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
  },
  bottom: {
    gap: spacing.sm,
  },
  topLift: {
    borderRadius: radius.lg,
    padding: 16,
  },
  topLiftHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topLiftLabel: {
    color: 'rgba(255,255,255,0.82)',
    fontFamily: typefaces.body,
    fontSize: 13,
  },
  topLiftName: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },
  topLiftValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 34,
    fontWeight: '700',
  },
  volumeRow: {
    alignItems: 'center',
    backgroundColor: 'rgba(10,10,10,0.64)',
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 13,
  },
  volumeLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  volumeLabel: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 13,
    fontWeight: '700',
  },
  volumeValue: {
    color: palette.green,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '700',
  },
  focus: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '700',
  },
  quote: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 23,
  },
});
