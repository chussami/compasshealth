import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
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
import { resetPasswordSchema, type ResetPasswordInput } from '@/features/auth/schemas';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/providers/auth-provider';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { session, initializing } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onBlur',
    defaultValues: { password: '' },
  });

  // A valid recovery session is established by the deep-link handler before we land here.
  const hasRecoverySession = !initializing && !!session;

  async function onValid(values: ResetPasswordInput) {
    setFormError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password: values.password });
    setSubmitting(false);
    if (error) {
      setFormError(mapAuthError(error));
      return;
    }
    // Password updated; the recovery session is now a normal session → go to the app.
    router.replace('/');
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
            <Text style={styles.heading}>Set a new password</Text>
            <Text style={styles.subtitle}>Choose a strong password you don&apos;t use elsewhere.</Text>
          </View>

          <Card style={styles.card}>
            {!hasRecoverySession ? (
              <ErrorBanner message="This reset link is invalid or has expired. Request a new one from Forgot Password." />
            ) : null}
            {formError ? <ErrorBanner message={formError} /> : null}

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <TextField
                  label="New password"
                  placeholder="At least 8 characters"
                  password
                  autoCapitalize="none"
                  textContentType="newPassword"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />

            <GradientButton
              label="Update password"
              loading={submitting}
              disabled={!hasRecoverySession}
              onPress={handleSubmit(onValid)}
            />
          </Card>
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
});
