import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type AuthTab = 'sign-in' | 'sign-up';

/** Pill-shaped segmented control. Active segment is white with a soft shadow. */
export function AuthTabs({ active }: { active: AuthTab }) {
  const router = useRouter();

  return (
    <View style={styles.track}>
      <Segment
        label="Sign in"
        isActive={active === 'sign-in'}
        onPress={() => router.replace('/sign-in')}
      />
      <Segment
        label="Sign up"
        isActive={active === 'sign-up'}
        onPress={() => router.replace('/sign-up')}
      />
    </View>
  );
}

function Segment({
  label,
  isActive,
  onPress,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.segment, isActive && styles.segmentActive]}
      onPress={onPress}
      disabled={isActive}>
      <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: Brand.segmentTrack,
    borderRadius: Brand.radius.pill,
    padding: 4,
  },
  segment: {
    flex: 1,
    height: 44,
    borderRadius: Brand.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: Brand.card,
    shadowColor: '#1A1A2E',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: { fontSize: 15, fontWeight: '600' },
  labelActive: { color: Brand.textPrimary },
  labelInactive: { color: Brand.textSecondary },
});
