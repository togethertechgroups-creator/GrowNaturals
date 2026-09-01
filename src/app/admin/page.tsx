'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Layers,
  FileText,
  Boxes,
  Users,
  Receipt,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminComingSoonPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid administrative email address.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Early access request recorded for Grow Naturals ERP.', 'success');
  };

  const upcomingModules = [
    {
      icon: Boxes,
      title: 'Botanical Inventory & Specimen Sourcing',
      desc: 'Real-time multi-nursery stock counts, batch age tracking, and automated low-stock alerts.',
    },
    {
      icon: Receipt,
      title: 'GST-Compliant Invoicing & Accounting',
      desc: 'Automated CGST/SGST tax invoicing, B2B tax credits, ledger balancing, and audit-ready reports.',
    },
    {
      icon: FileText,
      title: 'Landscape Quotations & 3D Estimates',
      desc: 'Interactive client estimation builder with tree specification costs, labor, and drip line billings.',
    },
    {
      icon: Users,
      title: 'Vendor Procurement & Nursery Payroll',
      desc: 'Pottery artisan purchase orders, supply chain tracking, and horticultural team payroll.',
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(3rem, 6vw, 6rem) 1rem' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '740px',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-elevated)',
          padding: 'clamp(2rem, 5vw, 3.5rem)',
          textAlign: 'center',
        }}
      >
        {/* Lock Emblem */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-surface-soft)',
            border: '2px solid var(--color-border)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary-dark)',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-subtle)',
          }}
        >
          <Lock size={28} color="var(--color-primary)" />
        </div>

        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
          Grow Naturals Enterprise Portal
        </span>

        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
          Administrative & ERP Suite — Coming in Phase 2
        </h1>

        <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '580px', margin: '0 auto 2.5rem auto', lineHeight: 1.65 }}>
          The centralized back-office control center for nursery inventory tracking, GST invoicing, landscape quotations, and vendor procurement is currently under development for Phase 2.
        </p>

        {/* Teaser of Planned ERP Modules */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem', textAlign: 'left', marginBottom: '2.5rem' }}>
          {upcomingModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={idx}
                style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-background)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-light)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                  <Icon size={16} />
                  <span>{mod.title}</span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>
                  {mod.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Notify / Request Early Access */}
        {submitted ? (
          <div style={{ padding: '1rem', backgroundColor: 'var(--color-primary-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--color-primary)', fontSize: '0.925rem', fontWeight: 500, marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} />
            <span>Thank you. Your administrative email has been prioritized for the Phase 2 rollout.</span>
          </div>
        ) : (
          <form onSubmit={handleNotify} style={{ display: 'flex', maxWidth: '460px', margin: '0 auto 2.5rem auto', gap: '8px', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="Enter administrative email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: '1 1 240px',
                padding: '0.75rem 1rem',
                fontSize: '0.875rem',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-background)',
              }}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>
              Request Access
            </button>
          </form>
        )}

        <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link href="/" className="btn btn-ghost btn-sm" style={{ gap: '6px' }}>
            <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} />
            <span>Return to Public Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
