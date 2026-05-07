import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { gradients, palette, typefaces } from '@/src/theme';

export function LiftMapLogo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={styles.row}>
      <LinearGradient colors={gradients.burn} style={[styles.mark, compact && styles.compactMark]}>
        <MaterialIcons name="fitness-center" size={compact ? 22 : 34} color={palette.white} />
        {!compact ? (
          <View style={styles.fireBadge}>
            <MaterialIcons name="local-fire-department" size={16} color={palette.black} />
          </View>
        ) : null}
      </LinearGradient>
      {!compact && (
        <View>
          <Text style={styles.name}>LiftMap</Text>
          <Text style={styles.tagline}>Turn workouts into moments</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mark: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactMark: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  fireBadge: {
    position: 'absolute',
    right: -7,
    top: -7,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: palette.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: -1.1,
  },
  tagline: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
});
