import type { ReactNode } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ShieldAlert, Loader2, LogOut, ArrowLeft, Settings2 } from 'lucide-react';
import { useAdminAuth } from './AdminAuthContext';
import { getSupabaseEnvStatus } from '../../lib/supabase/config';

export function AdminRouteGuard({ children }: { children: ReactNode }) {
  const { status, user, logout } = useAdminAuth();

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#000000] text-[#DEDBC8] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm tracking-wide text-[#A6A396]">
          <Loader2 className="h-4 w-4 animate-spin text-[#DEDBC8]" aria-hidden="true" />
          <span>Verifying editorial session…</span>
        </div>
      </div>
    );
  }

  if (status === 'unconfigured') {
    const envStatus = getSupabaseEnvStatus();
    return (
      <div className="min-h-screen bg-[#000000] text-[#DEDBC8] flex items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-xl border border-[#2A2A2A] bg-[#101010] p-8 space-y-5">
          <div className="flex items-center gap-3 text-[#DEDBC8]">
            <Settings2 className="h-5 w-5 text-[#A6A396]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight">Supabase Not Configured</h1>
          </div>
          <p className="text-sm leading-relaxed text-[#A6A396]">
            The editorial CMS requires a configured Supabase project before administrator login
            and content management are enabled. Add the missing public environment variables to
            your local <code className="text-[#DEDBC8]">.env</code> and Vercel project settings.
          </p>
          {envStatus.missingKeys.length > 0 && (
            <div className="rounded-lg border border-[#262626] bg-[#0A0A0A] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D7B72] mb-2">
                Missing Variables
              </p>
              <ul className="space-y-1 text-xs font-mono text-[#DEDBC8]">
                {envStatus.missingKeys.map((key) => (
                  <li key={key}>{key}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-[#2F2F2F] px-4 py-2 text-xs text-[#DEDBC8] hover:border-[#DEDBC8]/50 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Admin Login
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-[#A6A396] hover:text-[#DEDBC8] transition-colors"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'signed_out') {
    return <Navigate to="/admin" replace />;
  }

  if (status === 'unverified_email' || status === 'unauthorized') {
    return (
      <div className="min-h-screen bg-[#000000] text-[#DEDBC8] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-xl border border-[#2A2A2A] bg-[#101010] p-8 space-y-5">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-[#E5A07D]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight">Access Not Authorised</h1>
          </div>
          <p className="text-sm leading-relaxed text-[#A6A396]">
            {status === 'unverified_email'
              ? 'Your email address must be verified before accessing the editorial dashboard.'
              : 'This account does not have the required administrator claim for the Niche Synthesis editorial system.'}
          </p>
          {user?.email && (
            <p className="text-xs font-mono text-[#7D7B72] border border-[#242424] bg-[#0A0A0A] rounded-lg px-3 py-2">
              Signed in as: {user.email}
            </p>
          )}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-4 py-2 text-xs font-semibold text-[#000000] hover:bg-[#ECEAD9] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-[#A6A396] hover:text-[#DEDBC8] transition-colors"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
