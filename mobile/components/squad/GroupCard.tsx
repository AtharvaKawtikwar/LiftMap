import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { palette, typefaces } from '@/src/theme';

type GroupCardProps = {
  name: string;
  weeklyGoal: number;
  members: number;
};

export function GroupCard({ name, weeklyGoal, members }: GroupCardProps) {
  return (
    <AppCard>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{members} members</Text>
        <Text style={styles.meta}>{weeklyGoal}x weekly goal</Text>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  name: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 20,
    fontWeight: '900',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  meta: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '800',
  },
});
