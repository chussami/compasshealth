import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandHeader } from '@/components/ui/brand-header';
import { Card } from '@/components/ui/card';
import { ErrorBanner } from '@/components/ui/error-banner';
import { GradientButton } from '@/components/ui/gradient-button';
import { TextField } from '@/components/ui/text-field';
import { Brand } from '@/constants/theme';
import { mapAuthError } from '@/features/auth/errors';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/features/auth/schemas';
import { supabase } from '@/lib/supabase/client';

export default function ForgotPasswordScreen() {
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
    defaultValues: { email: '' },
  });

  async function onValid(values: ForgotPasswordInput) {
    setFormError(null);
    setSubmitting(true);
    const redirectTo = Linking.createURL('/reset-password');
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, { redirectTo });
    setSubmitting(false);
    if (error) {
      setFormError(mapAuthError(error));
      return;
    }
    setSentTo(values.email);
  }

  if (sentTo) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.successContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="mail-outline" size={40} color={Brand.primary} />
          </View>
          <Text style={styles.successTitle}>Check your email</Text>
          <Text style={styles.successBody}>
            {`If an account exists for ${sentTo}, we've sent a link to reset your password.`}
          </Text>
          <Link href="/sign-in" replace style={styles.link}>
            Back to sign in
          </Link>
        </View>
      </SafeAreaView>
    );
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
            <Text style={styles.heading}>Reset your password</Text>
            <Text style={styles.subtitle}>
              Enter your email and we&apos;ll send you a link to set a new one.
            </Text>
          </View>

          <Card style={styles.card}>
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

            <GradientButton
              label="Send reset link"
              loading={submitting}
              onPress={handleSubmit(onValid)}
            />
          </Card>

          <View style={styles.footerRow}>
            <Link href="/sign-in" replace style={styles.footerLink}>
              Back to sign in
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
  subtitle: { fontSize: 15, color: Brand.textSecondary, textAlign: 'center', paddingHorizontal: 8 },
  card: { gap: 18 },
  footerRow: { flexDirection: 'row', justifyContent: 'center' },
  footerLink: { color: Brand.primary, fontWeight: '600', fontSize: 14 },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 32,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: '#EAF6FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 24, fontWeight: '700', color: Brand.textPrimary },
  successBody: {
    fontSize: 15,
    color: Brand.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  link: { marginTop: 8, color: Brand.primary, fontWeight: '600', fontSize: 15 },
});
