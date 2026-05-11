import { Href, router } from 'expo-router';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, PressableProps, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { palette, radius, shadows, typefaces } from '@/src/theme';

type AppButtonProps = PressableProps & {
  title: string;
  href?: Href;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: ViewStyle;
};

export function AppButton({ title, href, icon, iconPosition = 'left', loading, variant = 'primary', disabled, onPress, style, ...props }: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={(event) => {
        if (href) {
          router.push(href);
          return;
        }

        onPress?.(event);
      }}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...props}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? palette.text : palette.orange} />
      ) : (
        <View style={styles.content}>
          {iconPosition === 'left' ? icon : null}
          <Text style={[styles.label, styles[`${variant}Label`]]}>{title}</Text>
          {iconPosition === 'right' ? icon : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radius.md,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: 18,
  },
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: palette.orange,
    ...shadows.orange,
  },
  secondary: {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  label: {
    fontFamily: typefaces.body,
    fontSize: 16,
    fontWeight: '700',
  },
  primaryLabel: {
    color: palette.text,
  },
  secondaryLabel: {
    color: palette.text,
  },
  ghostLabel: {
    color: palette.textSecondary,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.55,
  },
});
