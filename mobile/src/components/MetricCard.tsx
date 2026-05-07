import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/src/components/Card';
import { palette, radius, typefaces } from '@/src/theme';

type IconName = keyof typeof MaterialIcons.glyphMap;

export function MetricCard({
  label,
  value,
  helper,
  icon,
  tone = 'orange',
}: {
  label: string;
  value: string;
  helper?: string;
  icon: IconName;
  tone?: 'orange' | 'green' | 'yellow';
}) {
  const accent = tone === 'green' ? palette.green : tone === 'yellow' ? palette.yellow : palette.orange;

  return (
    <Card style={styles.card}>
      <View style={[styles.iconBubble, { backgroundColor: `${accent}22` }]}>
        <MaterialIcons name={icon} size={18} color={accent} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 138,
    justifyContent: 'space-between',
  },
  iconBubble: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: -1,
  },
  label: {
    color: palette.muted,
    fontFamily: typefaces.body,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  helper: {
    color: palette.dim,
    fontFamily: typefaces.body,
    fontSize: 12,
  },
});
