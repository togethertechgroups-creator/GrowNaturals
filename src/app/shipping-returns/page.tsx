import React from 'react';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Shipping & Returns Policy — Grow Naturals',
  description: 'Learn about our white-glove transit packaging and 14-day plant health guarantee.',
};

export default function ShippingReturnsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <div className="container-narrow">
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(2rem, 5vw, 4rem)' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            White-Glove Logistics
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '2rem' }}>
            Shipping & Return Policy
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                <Truck size={20} color="var(--color-primary)" />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', margin: 0 }}>
                  1. White-Glove Nursery Delivery
                </h3>
              </div>
              <p>
                • <strong>Complimentary Shipping:</strong> Automatically applied to all orders above ₹999 across India. For orders below ₹999, a flat packaging and handling charge of ₹150 applies.<br />
                • <strong>Transit Crating:</strong> Every specimen is secured inside a custom ventilated wooden crate with moisture-locked soil retention to prevent leaf or stem stress.<br />
                • <strong>Delivery Timeframe:</strong> Orders typically arrive within 2 to 4 business days. Real-time SMS and email tracking links are provided upon dispatch.
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                <RotateCcw size={20} color="var(--color-accent)" />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', margin: 0 }}>
                  2. 14-Day Plant Health Guarantee
                </h3>
              </div>
              <p>
                We stand 100% behind the vitality of our nursery specimens. If any plant suffers severe transit shock, leaf drop, or root stress within 14 days of delivery:
              </p>
              <ol style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <li>Take a clear photo of the plant and submit it via our AI Plant Doctor or directly to our WhatsApp concierge.</li>
                <li>Our horticulturist will assess the condition and prescribe treatment or initiate a complimentary replacement specimen.</li>
                <li>Replacement plants are dispatched in priority transit crates at zero additional cost to you.</li>
              </ol>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                <ShieldCheck size={20} color="var(--color-primary)" />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', margin: 0 }}>
                  3. Planters & Non-Living Accessories
                </h3>
              </div>
              <p>
                Artisanal terracotta, ceramic, and fiberstone planters can be returned or exchanged within 7 days of receipt provided they are unused and in original protective packaging.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
