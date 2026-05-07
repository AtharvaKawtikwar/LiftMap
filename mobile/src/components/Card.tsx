import { LinearGradient } from 'expo-linear-gradient';
import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { cardShadow, palette, radius } from '@/src/theme';

type CardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  gradient?: readonly [string, string, ...string[]];
  onPress?: () => void;
}>;

export function Card({ children, style, gradient, onPress }: CardProps) {
  const body = gradient ? (
    <LinearGradient colors={gradient} style={[styles.card, styles.gradientCard, style]}>
      {children}
    </LinearGradient>
  ) : (
    <View style={[styles.card, style]}>{children}</View>
  );

  if (!onPress) {
    return body;
  }

  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    padding: 16,
    ...cardShadow,
  },
  gradientCard: {
    borderColor: palette.borderStrong,
  },
  pressed: {
    opacity: 0.75,
  },
});
