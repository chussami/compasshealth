import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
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
import { ErrorBanner } from '@/components/ui/error-banner';
import { GradientButton } from '@/components/ui/gradient-button';
import { TextField } from '@/components/ui/text-field';
import { Brand } from '@/constants/theme';
import { mapAuthError } from '@/features/auth/errors';
import { signInSchema, type SignInInput } from '@/features/auth/schemas';
import { supabase } from '@/lib/supabase/client';

export default function SignInScreen() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { control, handleSubmit } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    mode: 'onBlur',
    defaultValues: { email: '', password: '' },
  });

  async function onValid(values: SignInInput) {
    setFormError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });
    setSubmitting(false);
    if (error) {
      setFormError(mapAuthError(error));
      return;
    }
    // On success, onAuthStateChange updates the session and the root layout redirects.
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
            {formError ? <ErrorBanner message={formError} /> : null}

            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <TextField
                  label="Email"
                  placeholder="you@example.com"
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <TextField
                  label="Password"
                  placeholder="Your password"
                  password
                  autoCapitalize="none"
                  textContentType="password"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />

            <Pressable
              onPress={() => router.push('/forgot-password')}
              style={styles.forgotWrap}
              hitSlop={6}>
              <Text style={styles.forgot}>Forgot Password?</Text>
            </Pressable>

            <GradientButton
              label="Sign in"
              loading={submitting}
              onPress={handleSubmit(onValid)}
            />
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
