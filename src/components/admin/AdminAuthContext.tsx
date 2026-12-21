import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  logoutAdmin,
  subscribeAdminAuth,
  type AdminSession,
} from '../../lib/supabase/auth';

interface AdminAuthContextValue extends AdminSession {
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession>({
    status: 'loading',
    user: null,
  });

  useEffect(() => {
    const unsubscribe = subscribeAdminAuth((next) => {
      setSession(next);
    });
    return unsubscribe;
  }, []);

  const logout = async () => {
    await logoutAdmin();
    setSession({ status: 'signed_out', user: null });
  };

  return (
    <AdminAuthContext.Provider value={{ ...session, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider.');
  }
  return ctx;
}
