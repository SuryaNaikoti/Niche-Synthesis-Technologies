import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Settings2, CheckCircle2 } from 'lucide-react';
import { useAdminAuth } from '../../components/admin/AdminAuthContext';
import { resetAdminPassword, signInAdmin } from '../../lib/supabase/auth';
import { getSupabaseEnvStatus } from '../../lib/supabase/config';
import { applyPageSeo } from '../../lib/seo';

function mapAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/user-disabled':
    case 'auth/invalid-email':
      return 'Unable to sign in with those credentials. Please check your details and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes before trying again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    default:
      return 'Unable to sign in. Please try again.';
  }
}

export function AdminLoginPage() {
  const { status } = useAdminAuth();
  const envStatus = getSupabaseEnvStatus();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    applyPageSeo({
      title: 'Editorial Admin | Niche Synthesis',
      description: 'Private editorial administration portal for Niche Synthesis Technologies.',
      path: '/admin',
      robots: 'noindex, nofollow',
    });
  }, []);

  if (status === 'authorized') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter both your email address and password.');
      return;
    }
    setSubmitting(true);
    try {
      const session = await signInAdmin(email, password, rememberSession);
      if (session.status === 'unverified_email') {
        setError('Please verify your email address before accessing the admin dashboard.');
      } else if (session.status === 'unauthorized') {
        setError('This account does not have administrator authorisation.');
      }
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetSent(false);
    if (!email.trim()) {
      setError('Enter your administrator email address.');
      return;
    }
    setSubmitting(true);
    try {
      await resetAdminPassword(email);
      setResetSent(true);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#DEDBC8] flex flex-col justify-between px-6 py-8">
      <div className="mx-auto w-full max-w-6xl flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs tracking-wide text-[#A6A396] hover:text-[#DEDBC8] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Website
        </Link>
        <span className="text-xs uppercase tracking-[0.22em] text-[#7D7B72]">
          Niche Synthesis
        </span>
      </div>

      <main className="mx-auto w-full max-w-md py-12">
        <div className="rounded-2xl border border-[#242424] bg-[#0E0E0E] p-8 md:p-10 shadow-2xl">
          <div className="mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#7D7B72]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Private Editorial Access</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#DEDBC8]">
              {mode === 'login' ? (
                <>
                  Admin <span className="font-serif italic font-normal">portal.</span>
                </>
              ) : (
                <>
                  Reset <span className="font-serif italic font-normal">password.</span>
                </>
              )}
            </h1>
            <p className="text-sm text-[#A6A396]">
              {mode === 'login'
                ? 'Sign in with your verified administrator account to manage articles and research.'
                : 'Enter your administrator email to receive a secure password reset link.'}
            </p>
          </div>

          {!envStatus.configured && (
            <div className="mb-6 rounded-xl border border-[#2D2A20] bg-[#14130E] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#DEDBC8]">
                <Settings2 className="h-4 w-4 text-[#C6B78A]" aria-hidden="true" />
                <span>Supabase configuration required</span>
              </div>
              <p className="text-xs leading-relaxed text-[#A6A396]">
                Configure <code className="text-[#DEDBC8]">VITE_SUPABASE_URL</code> and{' '}
                <code className="text-[#DEDBC8]">VITE_SUPABASE_ANON_KEY</code> before signing in.
                See <code className="text-[#DEDBC8]">docs/ADMIN_SETUP.md</code>.
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-[#4D2923] bg-[#1B0F0D] px-4 py-3 text-xs text-[#F2B8B0]"
            >
              {error}
            </div>
          )}

          {resetSent && (
            <div
              role="status"
              className="mb-5 rounded-lg border border-[#233D2E] bg-[#0D1912] px-4 py-3 text-xs text-[#A9E0BE] flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>If an account exists for that email, a password reset link has been sent.</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="block text-xs uppercase tracking-[0.16em] text-[#A6A396]">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-lg border border-[#2A2A2A] bg-[#060606] px-4 py-3 text-sm text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/60 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="block text-xs uppercase tracking-[0.16em] text-[#A6A396]">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-lg border border-[#2A2A2A] bg-[#060606] px-4 py-3 pr-11 text-sm text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/60 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D7B72] hover:text-[#DEDBC8] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-[#A6A396] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberSession}
                    onChange={(e) => setRememberSession(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-[#3A3A3A] bg-[#060606] accent-[#DEDBC8]"
                  />
                  <span>Keep me signed in</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset');
                    setError(null);
                    setResetSent(false);
                  }}
                  className="text-[#A6A396] hover:text-[#DEDBC8] transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={submitting || !envStatus.configured}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#DEDBC8] px-5 py-3 text-sm font-semibold text-[#000000] hover:bg-[#ECEAD9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Signing in…' : 'Sign In'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleReset} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label htmlFor="reset-email" className="block text-xs uppercase tracking-[0.16em] text-[#A6A396]">
                  Administrator Email
                </label>
                <input
                  id="reset-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-lg border border-[#2A2A2A] bg-[#060606] px-4 py-3 text-sm text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/60 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !envStatus.configured}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#DEDBC8] px-5 py-3 text-sm font-semibold text-[#000000] hover:bg-[#ECEAD9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Sending link…' : 'Send Reset Link'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                  setResetSent(false);
                }}
                className="w-full text-center text-xs text-[#A6A396] hover:text-[#DEDBC8] transition-colors cursor-pointer"
              >
                Back to Sign In
              </button>
            </form>
          )}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-6xl text-center text-[11px] tracking-wide text-[#5E5C55]">
        Authorised administrator access only. Public registration is disabled.
      </footer>
    </div>
  );
}
