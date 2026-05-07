import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typefaces } from '@/src/theme';

import { AppButton } from './AppButton';

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  ctaLabel?: string;
  onPress?: () => void;
};

export function EmptyState({ icon, title, description, ctaLabel, onPress }: EmptyStateProps) {
  return (
    <View style={styles.empty}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {ctaLabel && onPress ? <AppButton title={ctaLabel} onPress={onPress} style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: radius.xl,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: palette.surfaceWarm,
    borderRadius: 999,
    height: 54,
    justifyContent: 'center',
    marginBottom: 4,
    width: 54,
  },
  title: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  description: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.sm,
    width: '100%',
  },
});
