import { StyleSheet, View, type ViewProps } from 'react-native';

import { Brand } from '@/constants/theme';

/** White, rounded (24px) card with a soft shadow — the core surface. */
export function Card({ style, ...rest }: ViewProps) {
  return <View style={[styles.card, style]} {...rest} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.card,
    borderRadius: Brand.radius.card,
    padding: 24,
    shadowColor: '#1A1A2E',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
});
