import React from 'react';

export const metadata = {
  title: 'Privacy Policy — Grow Naturals',
  description: 'Grow Naturals Privacy Policy and customer data protection principles.',
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
      <div className="container-narrow">
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(2rem, 5vw, 4rem)' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Legal & Trust
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '2rem' }}>
            Privacy Policy
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            <p>
              At Grow Naturals Private Limited (&ldquo;Grow Naturals&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), we hold the privacy of our botanical connoisseurs in the highest regard. This Privacy Policy details how we gather, utilize, protect, and handle your personal data when browsing our public website, ordering botanical specimens, taking the Plant Quiz, or using the AI Plant Doctor.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              1. Information We Collect
            </h3>
            <p>
              • <strong>Account & Contact Information:</strong> Name, delivery address, email, and phone number provided during account creation or guest checkout.<br />
              • <strong>Diagnostic Submissions:</strong> Plant photos and symptom descriptions submitted through the AI Plant Doctor service.<br />
              • <strong>Quiz Responses:</strong> Space, sunlight, and routine preferences to tailor product recommendations.<br />
              • <strong>Payment Data:</strong> All financial payments are encrypted and processed through Razorpay. Grow Naturals does not store raw credit card or banking credentials on its servers.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              2. How We Use Your Data
            </h3>
            <p>
              Your data is used solely to prepare and fulfill botanical deliveries, provide AI horticultural diagnoses, provide tracking notifications, and offer personalized sanctuary recommendations. We never sell or license customer data to third-party advertisers.
            </p>

            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginTop: '0.5rem' }}>
              3. Data Security
            </h3>
            <p>
              We implement industry-standard 256-bit SSL encryption and strict server-side access controls to protect your personal details at all times.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
