import { Ionicons } from '@expo/vector-icons';
import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';

export default function CheckEmailScreen() {
  const { email } = useLocalSearchParams<{ email?: string }>();

  const message = email
    ? `We've sent a confirmation link to ${email}. Tap it to activate your account, then sign in.`
    : "We've sent you a confirmation link. Tap it to activate your account, then sign in.";

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Ionicons name="mail-outline" size={40} color={Brand.primary} />
        </View>
        <Text style={styles.title}>Check your email</Text>
        <Text style={styles.body}>{message}</Text>
        <Link href="/sign-in" replace style={styles.link}>
          Back to sign in
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32 },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: '#EAF6FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 24, fontWeight: '700', color: Brand.textPrimary },
  body: {
    fontSize: 15,
    color: Brand.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  link: { marginTop: 8, color: Brand.primary, fontWeight: '600', fontSize: 15 },
});
