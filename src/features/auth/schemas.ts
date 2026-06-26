import { z } from 'zod';

// Letters (incl. accented), spaces, hyphens, apostrophes — must start with a letter.
const NAME_RE = /^\p{L}[\p{L} '-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HAS_LETTER = /[A-Za-z]/;
const HAS_NUMBER = /\d/;

/** The latest date of birth that still makes someone 18+ today. */
export function maxDobForAdult(now = new Date()): Date {
  return new Date(now.getFullYear() - 18, now.getMonth(), now.getDate());
}

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(50, `${label} must be 50 characters or fewer`)
    .regex(NAME_RE, `${label} can only contain letters, spaces, hyphens and apostrophes`);

const emailField = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .regex(EMAIL_RE, 'Enter a valid email address');

const passwordField = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(HAS_LETTER, 'Password must include at least one letter')
  .regex(HAS_NUMBER, 'Password must include at least one number');

export const signUpSchema = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
  dateOfBirth: z
    .date({ error: 'Date of birth is required' })
    .max(maxDobForAdult(), 'You must be at least 18 years old'),
  email: emailField,
  password: passwordField,
});

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: emailField,
});

export const resetPasswordSchema = z.object({
  password: passwordField,
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
