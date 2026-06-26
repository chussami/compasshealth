type ErrorLike = { message?: string } | null | undefined;

/** Map raw Supabase auth errors to clear, user-facing messages. */
export function mapAuthError(error: ErrorLike): string {
  const raw = error?.message ?? '';
  const msg = raw.toLowerCase();

  if (
    msg.includes('already registered') ||
    msg.includes('already been registered') ||
    msg.includes('user already exists')
  ) {
    return 'That email is already registered. Try signing in instead.';
  }
  if (msg.includes('invalid login credentials')) {
    return 'Incorrect email or password.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Please confirm your email address before signing in. Check your inbox for the link.';
  }
  if (msg.includes('email link is invalid') || msg.includes('expired')) {
    return 'This link is invalid or has expired. Please request a new one.';
  }
  if (msg.includes('rate limit') || msg.includes('too many')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  return raw || 'Something went wrong. Please try again.';
}
