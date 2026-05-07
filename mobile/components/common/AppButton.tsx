import { Href, router } from 'expo-router';
import { ActivityIndicator, Pressable, PressableProps, StyleSheet, Text, ViewStyle } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';

type AppButtonProps = PressableProps & {
  title: string;
  href?: Href;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: ViewStyle;
};

export function AppButton({ title, href, loading, variant = 'primary', disabled, onPress, style, ...props }: AppButtonProps) {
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
      {loading ? <ActivityIndicator color={variant === 'primary' ? palette.text : palette.orange} /> : <Text style={[styles.label, styles[`${variant}Label`]]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    paddingHorizontal: 18,
  },
  primary: {
    backgroundColor: palette.orange,
  },
  secondary: {
    backgroundColor: palette.surfaceRaised,
    borderColor: palette.border,
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  label: {
    fontFamily: typefaces.body,
    fontSize: 15,
    fontWeight: '900',
  },
  primaryLabel: {
    color: palette.text,
  },
  secondaryLabel: {
    color: palette.text,
  },
  ghostLabel: {
    color: palette.orange,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.55,
  },
});
