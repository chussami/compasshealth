import { Link } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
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

export default function SignUpScreen() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showRequirements, setShowRequirements] = useState(false);

  async function signUp() {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { first_name: firstName.trim() } },
    });
    setLoading(false);
    if (error) {
      Alert.alert('Sign up failed', error.message);
      return;
    }
    // If email confirmation is enabled, there's no active session yet.
    if (!data.session) {
      Alert.alert('Check your email', 'Confirm your address to finish creating your account.');
    }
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
            <Text style={styles.heading}>Create your account</Text>
            <Text style={styles.subtitle}>Start tracking your health in minutes</Text>
          </View>

          <Card style={styles.card}>
            <AuthTabs active="sign-up" />

            <TextField
              label="First name"
              placeholder="Alex"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="givenName"
              value={firstName}
              onChangeText={setFirstName}
            />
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

            <View style={styles.passwordBlock}>
              <TextField
                label="Password"
                placeholder="Create a password"
                password
                autoCapitalize="none"
                textContentType="newPassword"
                value={password}
                onChangeText={setPassword}
                onInfoPress={() => setShowRequirements((s) => !s)}
                infoActive={showRequirements}
              />
              {showRequirements ? (
                <View style={styles.requirements}>
                  <Text style={styles.requirementsText}>
                    Use at least 8 characters, with a mix of letters and numbers.
                  </Text>
                </View>
              ) : null}
            </View>

            <GradientButton label="Create account" onPress={signUp} loading={loading} />
          </Card>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/sign-in" replace style={styles.footerLink}>
              Sign in
            </Link>
          </View>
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
  passwordBlock: { gap: 10 },
  requirements: { backgroundColor: '#EAF6FE', borderRadius: 12, padding: 12 },
  requirementsText: { color: Brand.textSecondary, fontSize: 13, lineHeight: 18 },
  footerRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { color: Brand.textSecondary, fontSize: 14 },
  footerLink: { color: Brand.primary, fontWeight: '600', fontSize: 14 },
});
