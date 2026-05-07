import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';

export function Pill({
  children,
  tone = 'orange',
}: {
  children: string;
  tone?: 'orange' | 'green' | 'muted' | 'yellow';
}) {
  const accent =
    tone === 'green'
      ? palette.green
      : tone === 'yellow'
        ? palette.yellow
        : tone === 'muted'
          ? palette.muted
          : palette.orange;

  return (
    <View style={[styles.pill, { borderColor: 'transparent', backgroundColor: `${accent}1f` }]}>
      <Text style={[styles.text, { color: accent }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  text: {
    fontFamily: typefaces.body,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
});
