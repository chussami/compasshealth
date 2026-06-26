import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

import type { Database } from './database.types';
import { secureStorageAdapter } from './secure-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase config. Set EXPO_PUBLIC_SUPABASE_URL and ' +
      'EXPO_PUBLIC_SUPABASE_ANON_KEY in your .env (see .env.example).',
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Encrypted-at-rest (Keychain/Keystore) session storage, chunked to handle
    // sessions over SecureStore's ~2KB per-value limit.
    storage: secureStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    // No URL-based session detection on native (that's a web-only concern);
    // email links (password reset / confirmation) are handled via deep links.
    detectSessionInUrl: false,
    // PKCE: email links carry a `?code=` we exchange via exchangeCodeForSession.
    flowType: 'pkce',
  },
});

// Keep the session fresh only while the app is in the foreground.
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
