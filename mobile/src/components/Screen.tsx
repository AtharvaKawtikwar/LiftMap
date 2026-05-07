import type { PropsWithChildren } from 'react';
import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/src/theme';

type ScreenProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
  scroll?: boolean;
}> &
  Omit<ScrollViewProps, 'contentContainerStyle'>;

export function Screen({ children, contentStyle, scroll = true, ...scrollProps }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      {scroll ? (
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          {...scrollProps}
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 96 },
            contentStyle,
          ]}>
          {children}
        </ScrollView>
      ) : (
        <View
          style={[
            styles.content,
            styles.staticContent,
            { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 96 },
            contentStyle,
          ]}>
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.background,
    overflow: 'hidden',
  },
  content: {
    paddingHorizontal: 20,
    gap: 16,
  },
  staticContent: {
    flex: 1,
  },
});
