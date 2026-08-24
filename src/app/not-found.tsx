import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{ minHeight: '75vh', backgroundColor: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '460px' }}>
        <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'var(--color-surface-soft)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
          <Compass size={36} />
        </div>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
          404 Sanctuary Notice
        </span>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
          Botanical Path Not Found
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
          The botanical page you are seeking may have been replanted or moved to another section of our sanctuary.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary btn-sm" style={{ gap: '6px' }}>
            <span>Return to Sanctuary</span>
            <ArrowRight size={14} />
          </Link>
          <Link href="/products" className="btn btn-secondary btn-sm">
            Browse All Botanicals
          </Link>
        </div>
      </div>
    </div>
  );
}
