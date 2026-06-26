import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader } from '@/components/ui/brand-header';
import { GradientButton } from '@/components/ui/gradient-button';
import { Screen } from '@/components/ui/screen';
import { Brand } from '@/constants/theme';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <Screen scroll={false} edges={['top', 'bottom']} contentStyle={styles.content}>
      <View style={styles.hero}>
        <BrandHeader />
        <Text style={styles.title}>Track your health, your way</Text>
        <Text style={styles.body}>
          Log symptoms, medication, food, sleep and stress — and see the patterns that matter.
        </Text>
      </View>

      <GradientButton label="Get started" onPress={() => router.replace('/sign-up')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'space-between', paddingVertical: 48 },
  hero: { alignItems: 'center', gap: 16, marginTop: 48 },
  title: { fontSize: 26, fontWeight: '700', color: Brand.textPrimary, textAlign: 'center' },
  body: {
    fontSize: 15,
    color: Brand.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 12,
  },
});
