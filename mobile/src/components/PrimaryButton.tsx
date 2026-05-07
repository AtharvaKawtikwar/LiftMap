import { Link, type Href } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { gradients, palette, radius, typefaces } from '@/src/theme';

export function PrimaryButton({
  label,
  href,
  onPress,
  secondary = false,
  disabled = false,
}: {
  label: string;
  href?: Href;
  onPress?: () => void;
  icon?: string;
  secondary?: boolean;
  disabled?: boolean;
}) {
  const button = secondary ? (
    <View style={[styles.button, styles.secondary, disabled && styles.disabled]}>
      <Text style={[styles.label, styles.secondaryLabel]}>{label}</Text>
    </View>
  ) : (
    <LinearGradient colors={gradients.action} style={[styles.button, disabled && styles.disabled]}>
      <Text style={styles.label}>{label}</Text>
    </LinearGradient>
  );

  const pressable = (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && !disabled && styles.pressed]}>
      {button}
    </Pressable>
  );

  if (!href) {
    return pressable;
  }

  return (
    <Link href={href} asChild>
      {pressable}
    </Link>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: radius.pill,
  },
  button: {
    minHeight: 56,
    borderRadius: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  label: {
    color: palette.white,
    fontFamily: typefaces.display,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  secondary: {
    backgroundColor: palette.background,
    borderWidth: 1,
    borderColor: palette.border,
  },
  secondaryLabel: {
    color: palette.text,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.5,
  },
});
