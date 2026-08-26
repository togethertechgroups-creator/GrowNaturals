'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Compass,
  Layers,
  Trees,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import logoImg from '@/assets/grownaturalslogo.jpeg';
import { useToast } from '@/context/ToastContext';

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
      
      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          padding: 'clamp(5.5rem, 9vw, 8rem) 0 clamp(4rem, 7vw, 6rem)',
          background: 'linear-gradient(135deg, #2A6449 0%, #1E4D36 45%, #163E2B 80%, #0F3020 100%)',
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}>
          <Image
            src="https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=2000&q=80"
            alt="Estate Landscaping Design"
            fill
            priority
            style={{ objectFit: 'cover', opacity: 0.25 }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(31,83,56,0.85) 0%, rgba(9,32,20,0.78) 100%)',
            }}
          />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Logo - Left Header Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image
                src={logoImg}
                alt="Grow Naturals Logo"
                width={52}
                height={52}
                priority
                unoptimized
                style={{ objectFit: 'contain', width: '52px', height: '52px' }}
              />
            </div>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#F4A261', fontWeight: 600 }}>
              Grow Naturals — Architectural Botanical Services
            </span>
          </div>

          <h1 className="display-title" style={{ color: '#FFFFFF', maxWidth: '840px', marginBottom: '1.25rem', fontWeight: 300 }}>
            Transforming Spaces into Living Sanctuaries.
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.88)', maxWidth: '680px', lineHeight: 1.65, marginBottom: '2.5rem', fontWeight: 300 }}>
            From luxury penthouse terrace gardens to multi-acre residential estate grounds, our master landscape architects curate timeless botanical environments.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              onClick={() => {
                setSelectedService('General Consultation');
                setInquiryModalOpen(true);
              }}
              className="btn btn-accent btn-lg"
            >
              Request Landscape Consultation
            </button>
            <Link
              href="https://wa.me/919876543210?text=Hi%20Grow%20Naturals,%20I%20would%20like%20to%20discuss%20a%20landscaping%20project."
              target="_blank"
              className="btn btn-outline-white btn-lg"
              style={{ gap: '8px' }}
            >
              <MessageCircle size={18} />
              <span>WhatsApp Concierge</span>
            </Link>
          </div>
        </div>
      </section>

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
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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
