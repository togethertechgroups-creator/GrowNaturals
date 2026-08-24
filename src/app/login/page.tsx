'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Lock, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login, demoLogin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    const res = await login(email, password);
    if (res.success) {
      router.push('/account');
    } else {
      setErrorMsg(res.error || 'Failed to sign in. Please verify credentials.');
      setIsLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setIsLoading(true);
    await demoLogin();
    router.push('/account');
  };

  return (
    <div style={{ minHeight: '85vh', backgroundColor: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-elevated)',
          padding: 'clamp(2rem, 4vw, 3rem)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <User size={24} />
          </div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
            Customer Sanctuary
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-primary-dark)', margin: 0 }}>
            Sign In to Grow Naturals
          </h1>
        </div>

        {/* 1-Click Demo Testing Button */}
        <div style={{ marginBottom: '1.75rem', padding: '1rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--color-primary-light)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
            ⚡ Instant Evaluation / Demo Access
          </span>
          <button
            type="button"
            onClick={handleQuickDemo}
            disabled={isLoading}
            className="btn btn-secondary btn-sm btn-full"
            style={{ fontSize: '0.8125rem' }}
          >
            <span>Fill Demo Customer (Aarav Sharma)</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              required
              placeholder="e.g. yourname@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <label className="form-label">Password</label>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Default: password123</span>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>

          {errorMsg && (
            <div style={{ padding: '0.75rem', backgroundColor: '#FDF2F2', border: '1px solid #F8B4B4', borderRadius: 'var(--radius-sm)', color: '#9B1C1C', fontSize: '0.8125rem' }}>
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-full btn-lg"
            style={{ gap: '8px', marginTop: '0.5rem' }}
          >
            {isLoading ? 'Signing In...' : 'Sign In to Sanctuary'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
          Don&apos;t have an account yet?{' '}
          <Link href="/register" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
