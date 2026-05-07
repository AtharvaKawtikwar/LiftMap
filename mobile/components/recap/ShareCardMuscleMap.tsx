import { StyleSheet, Text, View } from 'react-native';

import { palette, typefaces } from '@/src/theme';

export function ShareCardMuscleMap() {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>MUSCLE MAP</Text>
      <Text style={styles.title}>Coming Soon</Text>
      <Text style={styles.copy}>A clean body-map template is reserved for V1.5 once muscle heatmaps are reliable.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: 34,
    borderWidth: 1,
    height: 560,
    justifyContent: 'center',
    padding: 24,
    width: 315,
  },
  label: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 36,
    fontWeight: '900',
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
