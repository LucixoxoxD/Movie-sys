'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ReusableButton from './ReusableButton';

export default function AuthForm({ mode = 'login' }) {
  const router = useRouter();
  const isLogin = mode === 'login';

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!isLogin && !form.name) {
      setError('Please enter your name.');
      return;
    }

    setLoading(true);
    // Simulate async auth
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);

    // Redirect to home after mock auth
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎬</div>
          <h1 className="font-heading text-4xl text-text-primary tracking-wider mb-2">
            {isLogin ? 'WELCOME BACK' : 'JOIN CINEBOOK'}
          </h1>
          <p className="text-text-secondary font-body text-sm">
            {isLogin
              ? 'Sign in to access your bookings and more.'
              : 'Create an account to start booking movies.'}
          </p>
        </div>

        {/* Form card */}
        <div className="bg-surface rounded-2xl border border-white/5 p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name (register only) */}
            {!isLogin && (
              <div>
                <label className="block text-text-secondary text-sm font-body mb-1.5" htmlFor="name">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                  autoComplete="name"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-text-secondary text-sm font-body mb-1.5" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                className="input-field"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-900/20 border border-red-800/40 rounded-lg px-4 py-3">
                <p className="text-red-400 text-sm font-body">{error}</p>
              </div>
            )}

            {/* Forgot password (login only) */}
            {isLogin && (
              <div className="text-right -mt-2">
                <button type="button" className="text-accent text-xs font-body hover:underline">
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit */}
            <ReusableButton
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
              className="w-full mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  {isLogin ? 'Signing in…' : 'Creating account…'}
                </span>
              ) : isLogin ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </ReusableButton>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-text-secondary text-xs font-body">or</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Switch mode */}
          <p className="text-center text-text-secondary text-sm font-body">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <Link
              href={isLogin ? '/register' : '/login'}
              className="text-accent hover:underline font-semibold"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
