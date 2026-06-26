import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';

type Props = PropsWithChildren<{
  /** Wrap content in a ScrollView (default) vs a static flex View. */
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  edges?: readonly ('top' | 'right' | 'bottom' | 'left')[];
}>;

/** Standard branded screen scaffold: safe-area + background + consistent padding. */
export function Screen({ children, scroll = true, contentStyle, edges = ['top'] }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.content, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, styles.content, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  flex: { flex: 1 },
  content: { padding: 20, gap: 20 },
});
