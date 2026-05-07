import { Image, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/components/common/AppCard';
import { palette, radius, spacing, typefaces } from '@/src/theme';

import { ReactionBar } from './ReactionBar';

type GroupFeedItemProps = {
  name: string;
  caption: string;
  imageUrl?: string | null;
};

export function GroupFeedItem({ name, caption, imageUrl }: GroupFeedItemProps) {
  return (
    <AppCard style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.caption}>{caption}</Text>
      {imageUrl ? <Image source={{ uri: imageUrl }} style={styles.image} /> : <View style={styles.placeholder} />}
      <ReactionBar />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  name: {
    color: palette.text,
    fontFamily: typefaces.body,
    fontSize: 14,
    fontWeight: '900',
  },
  caption: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 13,
    lineHeight: 19,
  },
  image: {
    aspectRatio: 9 / 16,
    borderRadius: radius.lg,
    width: '100%',
  },
  placeholder: {
    aspectRatio: 9 / 16,
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    width: '100%',
  },
});
