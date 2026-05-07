import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';

const reactions = ['fire', 'strong', 'showed up'];

export function ReactionBar() {
  return (
    <View style={styles.row}>
      {reactions.map((reaction) => (
        <Pressable key={reaction} style={styles.button}>
          <Text style={styles.text}>{reaction}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  button: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  text: {
    color: palette.textSecondary,
    fontFamily: typefaces.body,
    fontSize: 12,
    fontWeight: '900',
  },
});
