import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';

export function ShareCardMuscleMap() {
  return (
    <LinearGradient colors={[palette.surface, palette.card, palette.background]} style={styles.card}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>L</Text>
      </View>
      <Text style={styles.label}>MUSCLE MAP</Text>
      <Text style={styles.title}>Coming Soon</Text>
      <Text style={styles.copy}>A clean body-map template is reserved for V1.5 once muscle heatmaps are reliable.</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderColor: palette.border,
    borderRadius: 30,
    borderWidth: 2,
    height: 560,
    justifyContent: 'center',
    padding: 28,
    width: 315,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: palette.orange,
    borderRadius: radius.lg,
    height: 56,
    justifyContent: 'center',
    marginBottom: 20,
    width: 56,
  },
  logoText: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
  },
  label: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 36,
    fontWeight: '700',
    marginTop: 8,
  },
  copy: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: 'center',
  },
});
