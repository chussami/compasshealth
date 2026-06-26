import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Supabase session storage backed by expo-secure-store.
 *
 * SecureStore encrypts values at rest (iOS Keychain / Android Keystore) but
 * warns/limits around ~2KB per value. Supabase sessions (access + refresh
 * tokens + user object) routinely exceed that, so we split the value into
 * fixed-size chunks under derived keys and store the chunk count under the
 * main key. Reads reassemble the chunks. `string.slice(...) + concat` is a
 * lossless round-trip, so any session size is supported.
 *
 * On web (react-native-web) SecureStore is unavailable, so we fall back to the
 * browser's localStorage.
 */

// Stay comfortably under SecureStore's ~2048-byte warning threshold, with
// headroom for the occasional multi-byte character.
const CHUNK_SIZE = 1800;
const isWeb = Platform.OS === 'web';

function chunkKey(key: string, index: number) {
  return `${key}.${index}`;
}

async function setChunked(key: string, value: string): Promise<void> {
  const count = Math.max(1, Math.ceil(value.length / CHUNK_SIZE));

  // Clear any leftover chunks from a previously larger value.
  const prev = await SecureStore.getItemAsync(key);
  const prevCount = prev ? Number.parseInt(prev, 10) || 0 : 0;
  for (let i = count; i < prevCount; i++) {
    await SecureStore.deleteItemAsync(chunkKey(key, i));
  }

  for (let i = 0; i < count; i++) {
    const slice = value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
    await SecureStore.setItemAsync(chunkKey(key, i), slice);
  }
  await SecureStore.setItemAsync(key, String(count));
}

async function getChunked(key: string): Promise<string | null> {
  const countStr = await SecureStore.getItemAsync(key);
  if (countStr == null) return null;

  const count = Number.parseInt(countStr, 10);
  if (!Number.isFinite(count) || count <= 0) return null;

  let value = '';
  for (let i = 0; i < count; i++) {
    const slice = await SecureStore.getItemAsync(chunkKey(key, i));
    if (slice == null) return null; // partial/corrupt — treat as no session
    value += slice;
  }
  return value;
}

async function removeChunked(key: string): Promise<void> {
  const countStr = await SecureStore.getItemAsync(key);
  const count = countStr ? Number.parseInt(countStr, 10) || 0 : 0;
  for (let i = 0; i < count; i++) {
    await SecureStore.deleteItemAsync(chunkKey(key, i));
  }
  await SecureStore.deleteItemAsync(key);
}

export const secureStorageAdapter = {
  getItem(key: string): string | null | Promise<string | null> {
    if (isWeb) return globalThis.localStorage.getItem(key);
    return getChunked(key);
  },
  setItem(key: string, value: string): void | Promise<void> {
    if (isWeb) {
      globalThis.localStorage.setItem(key, value);
      return;
    }
    return setChunked(key, value);
  },
  removeItem(key: string): void | Promise<void> {
    if (isWeb) {
      globalThis.localStorage.removeItem(key);
      return;
    }
    return removeChunked(key);
  },
};
