'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Leaf,
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { PageHero } from '@/components/ui/PageHero';
import spaceLivingRoomImg from '@/assets/spaces/living_room.png';

export default function ServicesPage() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Estate Landscaping & Design');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmitInquiry = async (e: React.FormEvent) => {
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
        body: JSON.stringify({ ...formData, service: selectedService }),
      });
      if (res.ok) {
        showToast('Thank you! Our Landscape Master Architect will connect with you within 24 hours.', 'success');
        setInquiryModalOpen(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (e) {
      showToast('Failed to send inquiry. Please try WhatsApp directly.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      id: 'consultation',
      title: '1. On-Site Botanical Consultation & Micro-Climate Study',
      desc: 'Our senior landscape architects visit your villa, terrace, or commercial grounds to assess sun trajectories, wind pressure, load-bearing capacities, and micro-climate conditions.',
      points: [
        'Light meter readings across key zones',
        'Structural weight analysis for rooftop terraces',
        'Soil fertility and drainage assessment',
        'Preliminary botanical moodboard',
      ],
      image: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'design',
      title: '2. 3D Architectural CAD Landscape Design & Modeling',
      desc: 'We visualize your landscape in photo-realistic 3D walkthroughs, showing plant canopies at maturity, subtle evening mood lighting, water features, and custom fiberstone planters.',
      points: [
        'Photo-realistic 3D daytime & night architectural renders',
        'Detailed planting palette specification sheets',
        'Automated drip & misting layout blueprints',
        'Hardscaping and pathway material harmonization',
      ],
      image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'installation',
      title: '3. Mature Specimen Procurement, Hoisting & Installation',
      desc: 'From 12-foot acclimatized specimen palms to delicate orchid pergolas, our execution crew handles specialized crane lifts, drainage engineering, and root zone preparation.',
      points: [
        'Hand-selected specimen trees from private nurseries',
        'Certified structural hoisting and crane logistics',
        'Multi-layer drainage and root barrier membranes',
        'Nutrient-charged organic bio-compost bedding',
      ],
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'maintenance',
      title: '4. White-Glove Estate Garden Maintenance & Concierge Care',
      desc: 'Preserve the architectural perfection of your landscape. Our dedicated horticultural crews manage pruning, soil rejuvenation, seasonal bloom rotation, and organic pest defense.',
      points: [
        'Fortnightly or monthly visits by trained botanists',
        'Preventative organic neem and microbial kelp nutrition',
        'Automated irrigation sensor calibration and servicing',
        'Complimentary plant health replacements during contract',
      ],
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh' }}>
      {/* Services Custom Emerald Architectural Hero Banner */}
      <PageHero
        badge="ARCHITECTURAL BOTANICAL SERVICES"
        badgeIcon={<Leaf size={14} color="#52B788" />}
        title="Transforming Spaces into"
        titleHighlight="Living Sanctuaries"
        subtitle="From penthouse terrace gardens to multi-acre residential estate grounds, our master landscape architects curate timeless environments."
        bgImage={spaceLivingRoomImg}
        bgColor="#0D2818"
        accentColor="#52B788"
        gradientOverlay="linear-gradient(135deg, rgba(13, 40, 24, 0.94) 0%, rgba(30, 77, 54, 0.84) 55%, rgba(45, 106, 79, 0.9) 100%)"
        stats={[
          { val: '250+', label: 'Estates Landscaped' },
          { val: '3D CAD', label: 'Walkthrough Visuals' },
          { val: '100%', label: 'White-Glove Care' },
        ]}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              setSelectedService('General Consultation');
              setInquiryModalOpen(true);
            }}
            style={{
              borderRadius: '999px',
              padding: '0.65rem 1.6rem',
              backgroundColor: '#52B788',
              color: '#0D2818',
              border: 'none',
              boxShadow: '0 8px 24px rgba(82, 183, 136, 0.45)',
              fontSize: '0.85rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Request Landscape Consultation</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </PageHero>

      {/* Services Breakdown Sections */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            {services.map((service, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={service.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                    gap: 'clamp(2rem, 5vw, 4.5rem)',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ order: isEven ? 2 : 1 }}>
                    <h2
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'var(--font-size-h2)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1.25,
                        marginBottom: '1rem',
                      }}
                    >
                      {service.title}
                    </h2>
                    <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                      {service.desc}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '2rem' }}>
                      {service.points.map((pt, pidx) => (
                        <div key={pidx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.925rem', color: 'var(--color-text-primary)' }}>
                          <CheckCircle2 size={16} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setSelectedService(service.title);
                        setInquiryModalOpen(true);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ gap: '6px' }}
                    >
                      <span>Inquire About This Service</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div
                    style={{
                      order: isEven ? 1 : 2,
                      position: 'relative',
                      height: '420px',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      {inquiryModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--color-overlay)',
            zIndex: 'var(--z-modal, 300)' as unknown as number,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
          onClick={() => setInquiryModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              width: '100%',
              maxWidth: '560px',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-elevated)',
              padding: '2rem',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', fontWeight: 600 }}>
                Bespoke Landscaping Inquiry
              </span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
                {selectedService}
              </h3>
            </div>

            <form onSubmit={handleSubmitInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="form-label">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rohini Roy"
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem' }}>
                <div>
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Project Details (Space size, location, vision) *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your space (e.g. 1200 sq ft terrace in Bengaluru, seeking modern minimalist planters and lush palms)..."
                  className="form-textarea"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setInquiryModalOpen(false)} className="btn btn-ghost btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-sm">
                  {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
