'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill all required fields.', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        showToast('Your message has been received by our concierge.', 'success');
      }
    } catch {
      showToast('Error sending message. Please connect via WhatsApp directly.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 5rem) 0' }}>
      <div className="container">
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Concierge & Support
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '0.75rem' }}>
            Connect with Grow Naturals
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '620px', margin: '0 auto' }}>
            Whether inquiring about architectural landscaping, rare orchid availability, or botanical care, our team is at your service.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'flex-start' }}>
          
          {/* Left Column: Form */}
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(1.75rem, 4vw, 2.5rem)', boxShadow: 'var(--shadow-card)' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary-dark)', marginBottom: '1.5rem' }}>
              Send an Inquiry
            </h2>

            {submitted ? (
              <div style={{ padding: '2rem', backgroundColor: 'var(--color-primary-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <CheckCircle2 size={36} color="var(--color-primary)" style={{ margin: '0 auto 0.75rem auto' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                  Inquiry Received
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                  A member of our botanical concierge will connect with you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Singhal"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Service Interest</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="form-select"
                  >
                    <option value="General Inquiry">General Botanical Inquiry</option>
                    <option value="Landscaping Design">Villa & Estate Landscaping Design</option>
                    <option value="Terrace Garden">Terrace & Balcony Garden</option>
                    <option value="Wholesale Pots">Artisanal Pots & Commercial Sourcing</option>
                    <option value="Plant Doctor Help">Plant Doctor / Horticultural Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="form-label">Message / Space Details *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-full btn-lg"
                  style={{ gap: '8px' }}
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Submitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Concierge Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* WhatsApp Direct Concierge Card */}
            <div style={{ padding: '2rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2E7D32', marginBottom: '1rem' }}>
                <MessageCircle size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                Instant WhatsApp Concierge
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Chat directly with our master horticulturists for live plant availability, care diagnosis, or urgent delivery queries.
              </p>
              <Link
                href="https://wa.me/919876543210?text=Hi%20Grow%20Naturals,%20I%20would%20like%20to%20speak%20with%20your%20concierge."
                target="_blank"
                className="btn btn-accent btn-sm"
                style={{ gap: '6px' }}
              >
                <MessageCircle size={15} />
                <span>Open WhatsApp Concierge</span>
              </Link>
            </div>

            {/* Business & Nursery Details Card */}
            <div style={{ padding: '2rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                Nursery & Flagship Studio
              </h3>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  <strong>Grow Naturals Mother Nursery & Sanctuary</strong><br />
                  Green Valley Boulevard, Sector 14, Whitefield<br />
                  Bengaluru, Karnataka 560066, India
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                <Phone size={18} color="var(--color-primary)" />
                <span>+91 98765 43210 / +91 80 4567 8900</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                <Mail size={18} color="var(--color-primary)" />
                <span>concierge@grownaturals.com</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: 'var(--color-text-secondary)', borderTop: '1px solid var(--color-border-light)', paddingTop: '1rem' }}>
                <Clock size={18} color="var(--color-accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Visiting Hours:</strong><br />
                  Monday – Saturday: 08:30 AM – 07:00 PM<br />
                  Sunday: 09:00 AM – 06:00 PM
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
