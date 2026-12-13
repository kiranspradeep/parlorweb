'use client';

import { useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { siteConfig } from '@/lib/site';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('from') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please provide both your email and password.');
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch('/api/admin/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || 'Authentication failed.');
          return;
        }

        // Redirect to dashboard or requested page
        router.push(redirectTo);
        router.refresh();
      } catch (err) {
        setError('Network error. Please check your connection.');
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-ivory-50 via-ivory-100 to-rose-50/40">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-rose-100 text-rose-600 mb-4 shadow-sm border border-rose-200/60">
            <Sparkles className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-espresso-900">
            {siteConfig.businessName.en}
          </h1>
          <p className="text-sm text-espresso-700/70 mt-1">
            Admin Management Portal • {siteConfig.location.city.en}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/90 backdrop-blur-sm border border-champagne-200/80 rounded-2xl p-8 shadow-editorial">
          <div className="mb-6">
            <h2 className="text-xl font-medium text-espresso-900">Sign In</h2>
            <p className="text-xs text-espresso-700/70 mt-1">
              Authorized access only for parlour management.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2.5 animate-fadeIn">
              <ShieldAlert className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-espresso-800 uppercase tracking-wider mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-espresso-700/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@beautyandstyle.in"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ivory-50/60 border border-champagne-200 text-espresso-900 text-sm placeholder:text-espresso-700/30 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition"
                  disabled={isPending}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-medium text-espresso-800 uppercase tracking-wider mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-espresso-700/40">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-ivory-50/60 border border-champagne-200 text-espresso-900 text-sm placeholder:text-espresso-700/30 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition"
                  disabled={isPending}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-espresso-700/40 hover:text-espresso-800 transition"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full mt-2 py-2.5 px-4 rounded-xl bg-espresso-900 text-ivory-50 text-sm font-medium hover:bg-espresso-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-espresso-900 disabled:opacity-60 transition shadow-sm flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-ivory-100 border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-espresso-700/50 mt-6">
          &copy; {new Date().getFullYear()} {siteConfig.businessName.en}. Koyilandy, Kerala.
        </p>
      </div>
    </div>
  );
}