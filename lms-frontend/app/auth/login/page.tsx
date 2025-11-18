'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-purple)] via-[var(--accent-cyan)] to-[var(--primary)] opacity-10"></div>
      <div className="absolute inset-0 bg-[var(--background)]"></div>

      {/* Floating Shapes */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[var(--accent-purple)] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-[var(--accent-cyan)] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-md w-full relative z-10 animate-fadeIn">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gradient mb-3">Classavo</h1>
          <p className="text-[var(--text-secondary)] text-lg">Learn anything, anytime</p>
        </div>

        <div className="glass-strong rounded-2xl shadow-xl p-8 hover-glow">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">Welcome back</h2>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 animate-slideIn">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-slideIn" style={{ animationDelay: '0.1s' }}>
              <label htmlFor="username" className="block text-sm font-semibold text-[var(--foreground)] mb-2">
                Username
              </label>
              <input
                id="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input hover:border-[var(--primary-light)]"
                placeholder="Enter your username"
              />
            </div>

            <div className="animate-slideIn" style={{ animationDelay: '0.2s' }}>
              <label htmlFor="password" className="block text-sm font-semibold text-[var(--foreground)] mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input hover:border-[var(--primary-light)]"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full mt-6 animate-slideIn"
              style={{ animationDelay: '0.3s' }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 text-center animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm text-[var(--text-secondary)]">
              Don't have an account?{' '}
              <Link href="/auth/register" className="font-semibold text-gradient-teal hover:opacity-80 transition-opacity">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
