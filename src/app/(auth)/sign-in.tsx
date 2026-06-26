import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthTabs } from '@/components/ui/auth-tabs';
import { BrandHeader } from '@/components/ui/brand-header';
import { Card } from '@/components/ui/card';
import { GradientButton } from '@/components/ui/gradient-button';
import { TextField } from '@/components/ui/text-field';
import { Brand } from '@/constants/theme';
import { supabase } from '@/lib/supabase/client';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signIn() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) Alert.alert('Sign in failed', error.message);
    // On success, onAuthStateChange updates the session and the root layout redirects.
  }

  function forgotPassword() {
    Alert.alert('Reset password', 'Password reset is coming soon.');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <BrandHeader />

          <View style={styles.intro}>
            <Text style={styles.heading}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to continue your health journey</Text>
          </View>

          <Card style={styles.card}>
            <AuthTabs active="sign-in" />

            <TextField
              label="Email"
              placeholder="you@example.com"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              value={email}
              onChangeText={setEmail}
            />
            <TextField
              label="Password"
              placeholder="Your password"
              password
              autoCapitalize="none"
              textContentType="password"
              value={password}
              onChangeText={setPassword}
            />

            <Pressable onPress={forgotPassword} style={styles.forgotWrap} hitSlop={6}>
              <Text style={styles.forgot}>Forgot Password?</Text>
            </Pressable>

            <GradientButton label="Sign in" onPress={signIn} loading={loading} />
          </Card>

          <Text style={styles.footer}>
            By continuing you agree to our <Text style={styles.footerLink}>Terms</Text> and{' '}
            <Text style={styles.footerLink}>Privacy Policy</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 24 },
  intro: { alignItems: 'center', gap: 6 },
  heading: { fontSize: 28, fontWeight: '700', color: Brand.textPrimary },
  subtitle: { fontSize: 15, color: Brand.textSecondary, textAlign: 'center' },
  card: { gap: 18 },
  forgotWrap: { alignSelf: 'flex-end', marginTop: -6 },
  forgot: { color: Brand.primary, fontWeight: '600', fontSize: 14 },
  footer: { textAlign: 'center', color: Brand.textSecondary, fontSize: 13, paddingHorizontal: 12 },
  footerLink: { color: Brand.textPrimary, fontWeight: '600' },
});
