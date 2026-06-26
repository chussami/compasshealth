import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';
import { Card } from './card';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body?: string;
};

/** Centred empty / placeholder state inside a card. */
export function EmptyState({ icon, title, body }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={28} color={Brand.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.body}>{body}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', gap: 10, paddingVertical: 36 },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF6FE',
  },
  title: { fontSize: 17, fontWeight: '700', color: Brand.textPrimary },
  body: {
    fontSize: 14,
    color: Brand.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },
});
