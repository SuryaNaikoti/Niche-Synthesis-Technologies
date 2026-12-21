import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const REQUIRED_KEYS = [
  'VITE_SUPABASE_URL',
  'VITE_SUPABASE_ANON_KEY',
] as const;

export interface SupabaseEnvStatus {
  configured: boolean;
  storageEnabled: boolean;
  missingKeys: string[];
}

export function isSupabaseStorageEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_SUPABASE_STORAGE === 'true';
}

export function getSupabaseEnvStatus(): SupabaseEnvStatus {
  const missingKeys = REQUIRED_KEYS.filter((key) => {
    const val = import.meta.env[key];
    return typeof val !== 'string' || val.trim().length === 0;
  });
  return {
    configured: missingKeys.length === 0,
    storageEnabled: isSupabaseStorageEnabled(),
    missingKeys,
  };
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;
  const status = getSupabaseEnvStatus();
  if (!status.configured) return null;

  const url = import.meta.env.VITE_SUPABASE_URL.trim();
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY.trim();

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return cachedClient;
}
