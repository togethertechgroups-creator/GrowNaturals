import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, Phone, Car, Navigation, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Nursery & Studio Location — Grow Naturals',
  description: 'Visit the Grow Naturals flagship nursery and botanical experience studio in Bengaluru.',
};

export default function LocationPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 5rem) 0' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Experience The Sanctuary
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '0.75rem' }}>
            Visit Our Nursery & Flagship Studio
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Walk through acres of acclimatized blooming orchids, specimen trees, and hand-thrown terracotta galleries.
          </p>
        </div>

        {/* 2-Column Location Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem', alignItems: 'flex-start', marginBottom: '4rem' }}>
          
          {/* Left Column: Location Details */}
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(1.75rem, 4vw, 2.5rem)', boxShadow: 'var(--shadow-card)' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary-dark)', marginBottom: '1.25rem' }}>
              Grow Naturals Flagship Sanctuary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.925rem', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Address:</strong><br />
                  Grow Naturals Mother Nursery & Sanctuary<br />
                  19/7, 80 FEET ROAD, Anna Salai, KK Nagar<br />
                  Tamil Nadu 625020, India
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Clock size={20} color="var(--color-accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Public Visiting Hours:</strong><br />
                  Monday to Saturday: 08:30 AM – 07:00 PM<br />
                  Sunday: 09:00 AM – 06:00 PM
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Phone size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Studio Desk:</strong><br />
                  +91 98765 43210 / +91 452 4567 890
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', borderTop: '1px solid var(--color-border-light)', paddingTop: '1rem' }}>
                <Car size={20} color="var(--color-text-muted)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Valet & Parking:</strong><br />
                  Dedicated on-site parking and plant loading bay available for all visitors.
                </div>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="https://www.google.com/maps/place/Grow+Naturals/@9.9291056,78.1433851,17z/data=!3m1!4b1!4m6!3m5!1s0x3b00c536dc0bf44b:0x1ebdc90f7ce485e1!8m2!3d9.9291056!4d78.1433851!16s%2Fg%2F11tt89qnh2"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ gap: '6px' }}
              >
                <Navigation size={14} />
                <span>Get Driving Directions</span>
              </a>
              <Link href="/contact" className="btn btn-secondary btn-sm">
                Book Horticulturist Tour
              </Link>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Card */}
          <div
            style={{
              height: '420px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-card)',
              position: 'relative',
              backgroundColor: 'var(--color-surface-soft)',
            }}
          >
            <iframe
              title="Grow Naturals Nursery Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.988188151!2d78.1433851!3d9.9291056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c536dc0bf44b%3A0x1ebdc90f7ce485e1!2sGrow%20Naturals!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </div>
  );
}
