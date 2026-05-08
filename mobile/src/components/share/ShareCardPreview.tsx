import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { featuredSession, profile } from '@/src/data/demo';
import { palette, radius, typefaces } from '@/src/theme';
import type { ShareCardTemplate } from '@/src/types';
import { formatVolume } from '@/src/utils/format';

export function ShareCardPreview({
  template,
  photoUri,
}: {
  template: ShareCardTemplate;
  photoUri?: string | null;
}) {
  const isStreak = template.id === 'streak-milestone';
  const isWeekly = template.id === 'weekly-recap';
  const heroValue = isStreak
    ? `${profile.streakDays}`
    : isWeekly
      ? `${profile.weeklyCompleted}/${profile.weeklyGoal}`
      : formatVolume(featuredSession.volume);
  const heroLabel = isStreak ? 'day streak' : isWeekly ? 'weekly goal' : 'moved today';

  return (
    <View style={styles.card} collapsable={false}>
      <View style={styles.hero}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} contentFit="cover" transition={180} />
        ) : (
          <LinearGradient colors={template.gradient} style={styles.photoPlaceholder}>
            <View style={styles.diagonal} />
            <Text style={styles.placeholderText}>Add your lift photo</Text>
          </LinearGradient>
        )}
        <LinearGradient colors={['rgba(0,0,0,0.08)', 'rgba(0,0,0,0.78)']} style={styles.heroShade} />
        <View style={styles.cardTop}>
          <Text style={styles.brand}>LIFTMAP</Text>
          <Text style={styles.kicker}>{template.kicker}</Text>
        </View>
        <View style={styles.heroCopy}>
          <Text style={[styles.templateLabel, { color: template.accent }]}>{template.label}</Text>
          <Text style={styles.cardTitle}>{template.title}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.athleteRow}>
          <View style={[styles.avatar, { borderColor: template.accent }]}>
            <Text style={styles.avatarText}>{profile.initials}</Text>
          </View>
          <View>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.handle}>
              {profile.handle} at {profile.gym}
            </Text>
          </View>
        </View>

        <View style={styles.heroMetric}>
          <Text style={styles.heroValue}>{heroValue}</Text>
          <Text style={styles.heroLabel}>{heroLabel}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{featuredSession.durationMinutes}m</Text>
            <Text style={styles.statLabel}>time</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{featuredSession.prCount}</Text>
            <Text style={styles.statLabel}>PRs</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>₹{profile.costPerWorkout.toFixed(0)}</Text>
            <Text style={styles.statLabel}>cost</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 326,
    minHeight: 520,
    borderRadius: 36,
    overflow: 'hidden',
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.borderStrong,
  },
  hero: {
    height: 282,
    overflow: 'hidden',
    backgroundColor: palette.surfaceWarm,
  },
  photo: {
    ...StyleSheet.absoluteFillObject,
  },
  photoPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagonal: {
    position: 'absolute',
    width: 420,
    height: 120,
    backgroundColor: 'rgba(0,0,0,0.22)',
    transform: [{ rotate: '-18deg' }],
  },
  placeholderText: {
    color: palette.black,
    fontFamily: typefaces.display,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -1,
    textTransform: 'uppercase',
    width: 190,
    textAlign: 'center',
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
  },
  cardTop: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: palette.white,
    fontFamily: typefaces.mono,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  kicker: {
    color: palette.white,
    fontFamily: typefaces.body,
    fontSize: 11,
    opacity: 0.76,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  heroCopy: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 18,
  },
  templateLabel: {
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  cardTitle: {
    color: palette.white,
    fontFamily: typefaces.display,
    fontSize: 43,
    fontWeight: '900',
    letterSpacing: -2.2,
    lineHeight: 43,
  },
  body: {
    padding: 20,
    gap: 17,
  },
  athleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: palette.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontWeight: '900',
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
  },
  handle: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
  },
  heroMetric: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: palette.border,
    paddingVertical: 16,
  },
  heroValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 43,
    fontWeight: '900',
    letterSpacing: -2,
  },
  heroLabel: {
    color: palette.muted,
    fontFamily: typefaces.body,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 11,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  stat: {
    flex: 1,
    borderRadius: radius.md,
    backgroundColor: palette.backgroundSoft,
    padding: 12,
  },
  statValue: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 21,
    fontWeight: '900',
  },
  statLabel: {
    color: palette.dim,
    fontFamily: typefaces.body,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
