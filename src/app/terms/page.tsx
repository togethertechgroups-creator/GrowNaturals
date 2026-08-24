import React from 'react';

export const metadata = {
  title: 'Terms of Service — Grow Naturals',
  description: 'Grow Naturals Terms and Conditions of service and sale.',
};

export default function TermsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <div className="container-narrow">
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(2rem, 5vw, 4rem)' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Legal & Trust
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '2rem' }}>
            Terms & Conditions
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            <p>
              Welcome to Grow Naturals. By accessing our platform, purchasing living botanicals, planters, or utilizing our AI Plant Doctor and landscaping services, you agree to comply with the following terms.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              1. Botanical Variations
            </h3>
            <p>
              Living plants are biological specimens that naturally vary in leaf shape, branching structure, and flower spike count. Product photographs represent mature, acclimatized specimens; individual plants delivered will have their own unique botanical personality while adhering to advertised height and health specifications.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              2. Payments & Order Placement
            </h3>
            <p>
              Prices listed on Grow Naturals are in Indian National Rupees (INR) and are inclusive of all applicable taxes. Orders are confirmed upon successful authorization via the Razorpay payment gateway.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              3. AI Plant Doctor Advisory Disclaimer
            </h3>
            <p>
              The Grow Naturals AI Plant Doctor provides probabilistic horticultural insights based on computer vision analysis. While highly effective for common distress patterns, it serves as an educational and preventative advisory and should be complemented with our expert horticultural concierge for complex pathology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
