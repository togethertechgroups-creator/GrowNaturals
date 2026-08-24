'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  RotateCcw,
  Leaf,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Welcome to the Grow Naturals Botanical Society! Check your inbox for your 10% welcome privilege.', 'success');
    setEmail('');
  };

  return (
    <footer style={{ backgroundColor: 'var(--color-surface-dark)', color: '#E5EAE7', paddingTop: '4.5rem', paddingBottom: '2.5rem' }}>
      
      {/* Brand Value Pillars */}
      <div className="container" style={{ paddingBottom: '3.5rem', borderBottom: '1px solid var(--color-border-dark)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(45, 106, 79, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent-gold)',
              flexShrink: 0,
            }}>
              <Leaf size={22} />
            </div>
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>Nursery-Grown Vitality</h4>
              <p style={{ color: '#9BB0A3', fontSize: '0.8125rem', margin: 0, lineHeight: 1.4 }}>Acclimatized botanical specimens nurtured by veteran horticulturists.</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(45, 106, 79, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent-gold)',
              flexShrink: 0,
            }}>
              <Truck size={22} />
            </div>
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>White-Glove Delivery</h4>
              <p style={{ color: '#9BB0A3', fontSize: '0.8125rem', margin: 0, lineHeight: 1.4 }}>Custom transit crating ensuring pots and blooming plants arrive flawless.</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(45, 106, 79, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent-gold)',
              flexShrink: 0,
            }}>
              <Stethoscope size={22} />
            </div>
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>Plant Doctor Guarantee</h4>
              <p style={{ color: '#9BB0A3', fontSize: '0.8125rem', margin: 0, lineHeight: 1.4 }}>Free AI diagnosis and expert botanical care assistance for life.</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(45, 106, 79, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent-gold)',
              flexShrink: 0,
            }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '0.25rem', fontFamily: 'var(--font-serif)' }}>14-Day Plant Health Transit</h4>
              <p style={{ color: '#9BB0A3', fontSize: '0.8125rem', margin: 0, lineHeight: 1.4 }}>Zero-risk replacement guarantee if any plant shows transit stress.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
        }}>
          
          {/* Brand Bio */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
              }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 600 }}>G</span>
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.04em' }}>
                GROW NATURALS
              </span>
            </div>
            <p style={{ color: '#9BB0A3', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Purveyors of elevated botanical luxury, architectural planters, and transcendent estate landscape design. Bringing alive sanctuaries of natural serenity.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem', color: '#B3C4BA' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="var(--color-accent-gold)" />
                <span>Grow Naturals Sanctuary & Nursery, Green Valley Road</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="var(--color-accent-gold)" />
                <span>+91 98765 43210 (Concierge WhatsApp)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="var(--color-accent-gold)" />
                <span>concierge@grownaturals.com</span>
              </div>
            </div>
          </div>

          {/* Catalog Navigation */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)' }}>
              Botanical Catalog
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', padding: 0 }}>
              <li><Link href="/products" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>All Living Plants</Link></li>
              <li><Link href="/category/flowers" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Exotic Flowers & Orchids</Link></li>
              <li><Link href="/category/pots" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Artisanal Terracotta & Ceramic Pots</Link></li>
              <li><Link href="/category/landscaping" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Specimen Trees & Foliage</Link></li>
              <li><Link href="/category/seeds-soil-care" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Organic Soil & Plant Nutrition</Link></li>
            </ul>
          </div>

          {/* Signature Differentiators & Services */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)' }}>
              Services & Innovations
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', padding: 0 }}>
              <li>
                <Link href="/quiz" style={{ color: 'var(--color-accent-gold)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Sparkles size={14} /> <span>Signature Plant Quiz</span>
                </Link>
              </li>
              <li>
                <Link href="/plant-doctor" style={{ color: '#9BB0A3', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Stethoscope size={14} /> <span>AI Plant Doctor</span>
                </Link>
              </li>
              <li><Link href="/services" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Architectural Landscaping</Link></li>
              <li><Link href="/gallery" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Landscaping Project Gallery</Link></li>
              <li><Link href="/location" style={{ color: '#9BB0A3', fontSize: '0.875rem' }}>Store & Nursery Locator</Link></li>
              <li>
                <Link href="/admin" style={{ color: '#6E8276', fontSize: '0.8125rem', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                  <Lock size={12} /> Admin Portal (Coming Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Botanical Society Newsletter */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)' }}>
              Botanical Society
            </h4>
            <p style={{ color: '#9BB0A3', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '1rem' }}>
              Subscribe for seasonal plant releases, rare orchid drops, and private landscaping previews. Enjoy 10% off your inaugural order.
            </p>
            {subscribed ? (
              <div style={{ padding: '0.75rem', backgroundColor: 'rgba(45, 106, 79, 0.3)', borderRadius: 'var(--radius-sm)', color: '#A7D7B5', fontSize: '0.85rem' }}>
                ✓ You are enrolled in the Botanical Society.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 2.5rem 0.75rem 0.85rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid var(--color-border-dark)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#FFFFFF',
                      fontSize: '0.875rem',
                    }}
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    style={{
                      position: 'absolute',
                      right: '6px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--color-accent-gold)',
                      padding: '4px',
                    }}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#6E8276' }}>We respect your sanctuary. Unsubscribe at any time.</span>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Bottom Bar: Copyright & Policies */}
      <div className="container" style={{ borderTop: '1px solid var(--color-border-dark)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', fontSize: '0.8125rem', color: '#6E8276' }}>
        <div>
          © {new Date().getFullYear()} Grow Naturals Private Limited. All rights reserved. Crafted for botanical luxury.
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link href="/privacy-policy" style={{ color: '#9BB0A3' }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: '#9BB0A3' }}>Terms of Service</Link>
          <Link href="/shipping-returns" style={{ color: '#9BB0A3' }}>Shipping & Returns</Link>
          <Link href="/faq" style={{ color: '#9BB0A3' }}>FAQs</Link>
          <Link href="/contact" style={{ color: '#9BB0A3' }}>Contact Concierge</Link>
        </div>
      </div>
    </footer>
  );
};
