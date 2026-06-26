import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Controller, useForm, type FieldErrors } from 'react-hook-form';
import {
  findNodeHandle,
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
import { DateField } from '@/components/ui/date-field';
import { ErrorBanner } from '@/components/ui/error-banner';
import { GradientButton } from '@/components/ui/gradient-button';
import { TextField } from '@/components/ui/text-field';
import { Brand } from '@/constants/theme';
import { mapAuthError } from '@/features/auth/errors';
import { maxDobForAdult, signUpSchema, type SignUpInput } from '@/features/auth/schemas';
import { supabase } from '@/lib/supabase/client';
import { toISODate } from '@/utils/date';

const FIELD_ORDER: (keyof SignUpInput)[] = [
  'firstName',
  'lastName',
  'dateOfBirth',
  'email',
  'password',
];

export default function SignUpScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const fieldRefs = useRef<Record<string, View | null>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const maxDob = maxDobForAdult();

  const { control, handleSubmit } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      dateOfBirth: undefined,
    },
  });

  function scrollToFirstError(errors: FieldErrors<SignUpInput>) {
    const firstKey = FIELD_ORDER.find((key) => errors[key]);
    const node = firstKey ? fieldRefs.current[firstKey] : null;
    const scrollNode = findNodeHandle(scrollRef.current);
    if (node && scrollNode) {
      node.measureLayout(scrollNode, (_x, y) => {
        scrollRef.current?.scrollTo({ y: Math.max(y - 24, 0), animated: true });
      });
    }
  }

  async function onValid(values: SignUpInput) {
    setFormError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          first_name: values.firstName,
          last_name: values.lastName,
          date_of_birth: toISODate(values.dateOfBirth),
        },
      },
    });
    setSubmitting(false);

    if (error) {
      setFormError(mapAuthError(error));
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    router.replace({ pathname: '/check-email', params: { email: values.email } });
  }

  const setFieldRef = (name: string) => (node: View | null) => {
    fieldRefs.current[name] = node;
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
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
            {formError ? <ErrorBanner message={formError} /> : null}

            <Controller
              control={control}
              name="firstName"
              render={({ field, fieldState }) => (
                <View ref={setFieldRef('firstName')}>
                  <TextField
                    label="First name"
                    placeholder="Alex"
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="givenName"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="lastName"
              render={({ field, fieldState }) => (
                <View ref={setFieldRef('lastName')}>
                  <TextField
                    label="Last name"
                    placeholder="Rivera"
                    autoCapitalize="words"
                    autoComplete="name-family"
                    textContentType="familyName"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="dateOfBirth"
              render={({ field, fieldState }) => (
                <View ref={setFieldRef('dateOfBirth')}>
                  <DateField
                    label="Date of birth"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                    maximumDate={maxDob}
                    placeholder="Select your date of birth"
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <View ref={setFieldRef('email')}>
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
                </View>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <View ref={setFieldRef('password')}>
                  <TextField
                    label="Password"
                    placeholder="At least 8 characters"
                    password
                    autoCapitalize="none"
                    textContentType="newPassword"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                  />
                </View>
              )}
            />

            <GradientButton
              label="Create account"
              loading={submitting}
              onPress={handleSubmit(onValid, scrollToFirstError)}
            />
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
  footerRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { color: Brand.textSecondary, fontSize: 14 },
  footerLink: { color: Brand.primary, fontWeight: '600', fontSize: 14 },
});
