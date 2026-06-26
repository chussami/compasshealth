import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel?: string;
  /** Accent colour for the icon + its tinted circle. */
  tint?: string;
  onPress?: () => void;
  destructive?: boolean;
  showChevron?: boolean;
};

/** A tappable row: tinted icon circle, label (+ optional sublabel), chevron. */
export function ListRow({
  icon,
  label,
  sublabel,
  tint = Brand.primary,
  onPress,
  destructive = false,
  showChevron = true,
}: Props) {
  const accent = destructive ? Brand.danger : tint;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={[styles.iconCircle, { backgroundColor: `${accent}1A` }]}>
        <Ionicons name={icon} size={20} color={accent} />
      </View>
      <View style={styles.text}>
        <Text style={[styles.label, destructive && styles.destructive]}>{label}</Text>
        {sublabel ? <Text style={styles.sublabel}>{sublabel}</Text> : null}
      </View>
      {showChevron ? (
        <Ionicons name="chevron-forward" size={18} color={Brand.placeholder} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  pressed: { opacity: 0.6 },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: 2 },
  label: { fontSize: 16, fontWeight: '600', color: Brand.textPrimary },
  destructive: { color: Brand.danger },
  sublabel: { fontSize: 13, color: Brand.textSecondary },
});
