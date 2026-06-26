import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';
import { CompassMark } from './compass-mark';

/** Centred logo mark + "Compass Health" wordmark. */
export function BrandHeader() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Brand.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.logo}>
        <CompassMark size={40} color="#fff" centerColor={Brand.primary} />
      </LinearGradient>
      <Text style={styles.wordmark}>Compass Health</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 12 },
  logo: {
    width: 68,
    height: 68,
    borderRadius: Brand.radius.logo,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Brand.primary,
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  wordmark: { fontSize: 22, fontWeight: '700', color: Brand.textPrimary, letterSpacing: 0.2 },
});
