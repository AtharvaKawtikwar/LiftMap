import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typefaces } from '@/src/theme';

type StatBlockProps = {
  label: string;
  value: string;
  subtext?: string;
  icon?: ReactNode;
};

export function StatBlock({ label, value, subtext, icon }: StatBlockProps) {
  return (
    <View style={styles.stat}>
      <View style={styles.topRow}>
        <Text style={styles.label}>{label}</Text>
        {icon}
      </View>
      <Text style={styles.value}>{value}</Text>
      {subtext ? <Text style={styles.subtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    backgroundColor: palette.background,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    gap: 6,
    minWidth: '46%',
    padding: spacing.md,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  value: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 24,
    fontWeight: '700',
  },
  subtext: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    lineHeight: 17,
  },
});
