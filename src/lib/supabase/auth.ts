import type { User } from '@supabase/supabase-js';
import { getSupabaseClient } from './config';

export type AdminAuthStatus =
  | 'loading'
  | 'unconfigured'
  | 'signed_out'
  | 'unverified_email'
  | 'unauthorized'
  | 'authorized';

export interface AdminUserInfo {
  uid: string;
  email: string | null;
  emailVerified: boolean;
}

export interface AdminSession {
  status: AdminAuthStatus;
  user: AdminUserInfo | null;
}

function toUserInfo(user: User): AdminUserInfo {
  return {
    uid: user.id,
    email: user.email ?? null,
    emailVerified: Boolean(user.email_confirmed_at),
  };
}

export function verifyAdminUser(user: User): AdminAuthStatus {
  if (!user.email_confirmed_at) {
    return 'unverified_email';
  }
  const role = user.app_metadata?.role;
  return role === 'admin' ? 'authorized' : 'unauthorized';
}

export function subscribeAdminAuth(callback: (session: AdminSession) => void): () => void {
  const client = getSupabaseClient();
  if (!client) {
    callback({ status: 'unconfigured', user: null });
    return () => {};
  }

  let active = true;

  const refreshServerSession = () => {
    client.auth.getUser().then(({ data, error }) => {
      if (!active) return;
      if (error || !data.user) {
        callback({ status: 'signed_out', user: null });
        return;
      }
      callback({
        status: verifyAdminUser(data.user),
        user: toUserInfo(data.user),
      });
    });
  };

  // Verify initial session using fresh server-side getUser() check
  refreshServerSession();

  const { data: subscription } = client.auth.onAuthStateChange((event, session) => {
    if (!active) return;
    if (!session?.user) {
      callback({ status: 'signed_out', user: null });
      return;
    }
    if (event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
      refreshServerSession();
      return;
    }
    callback({
      status: verifyAdminUser(session.user),
      user: toUserInfo(session.user),
    });
  });

  // Re-verify admin role server-side when the browser tab regains focus
  const handleFocus = () => {
    if (!active) return;
    refreshServerSession();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('focus', handleFocus);
  }

  return () => {
    active = false;
    subscription.subscription.unsubscribe();
    if (typeof window !== 'undefined') {
      window.removeEventListener('focus', handleFocus);
    }
  };
}

export async function signInAdmin(
  email: string,
  password: string,
  _rememberSession: boolean,
): Promise<AdminSession> {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase is not configured yet.');
  }

  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.user) {
    throw new Error('Unable to sign in with those credentials. Please check your details and try again.');
  }

  return {
    status: verifyAdminUser(data.user),
    user: toUserInfo(data.user),
  };
}

export async function resetAdminPassword(email: string): Promise<void> {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase is not configured yet.');
  }
  await client.auth.resetPasswordForEmail(email.trim());
}

export async function logoutAdmin(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.auth.signOut();
}
