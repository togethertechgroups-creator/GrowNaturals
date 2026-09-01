'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Camera,
  MessageCircle,
  Globe,
  CheckCircle2,
  Truck,
  Compass,
  Zap,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import logoImg from '@/assets/grownaturalslogo.jpeg';
import { useToast } from '@/context/ToastContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Welcome to the Botanical Society! Check your inbox for your welcome privilege.', 'success');
    setEmail('');
  };

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: '#070D09',
        color: '#FFFFFF',
        width: '100%',
        marginTop: 'clamp(3rem, 6vw, 5rem)',
        overflow: 'hidden',
        fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif",
      }}
    >
      {/* 🌈 1. VIBRANT GRADIENT GLOW TOP BAR */}
      <div
        style={{
          height: '4px',
          width: '100%',
          background: 'linear-gradient(90deg, #C86D51 0%, #F4A261 35%, #52B788 70%, #C86D51 100%)',
          boxShadow: '0 0 20px rgba(244, 162, 97, 0.6)',
        }}
      />

      {/* 🌟 Background Multi-Point Glowing Radial Aura */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background: `
            radial-gradient(circle at 10% 20%, rgba(200, 109, 81, 0.18) 0%, transparent 40%),
            radial-gradient(circle at 90% 40%, rgba(82, 183, 136, 0.22) 0%, transparent 45%),
            radial-gradient(circle at 50% 90%, rgba(244, 162, 97, 0.15) 0%, transparent 50%)
          `,
        }}
      />

      {/* 🌿 2. BOLD & HIGH-CONTRAST HERO CARE & DIAGNOSTIC CARD (COMPACT) */}
      <div
        style={{
          padding: '1.75rem 0 1.25rem 0',
          position: 'relative',
          zIndex: 1,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="container">
          <div
            style={{
              padding: '1rem 1.5rem',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(20, 38, 27, 0.9) 0%, rgba(12, 24, 17, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(244, 162, 97, 0.35)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            {/* Left Header */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
                <span
                  style={{
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(244, 162, 97, 0.15)',
                    border: '1px solid rgba(244, 162, 97, 0.4)',
                    color: '#F4A261',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    boxShadow: '0 0 10px rgba(244, 162, 97, 0.15)',
                  }}
                >
                  <Zap size={10} color="#F4A261" />
                  <span>24/7 Botanical Concierge</span>
                </span>
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                  margin: 0,
                  marginBottom: '0.25rem',
                }}
              >
                Instant Plant Care &amp; AI Disease Doctor
              </h3>
              <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', margin: 0, lineHeight: 1.4, maxWidth: '440px' }}>
                Snap a leaf photo for instant AI diagnosis or talk directly with certified senior horticulturists on WhatsApp.
              </p>
            </div>

            {/* Right Action Cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', width: '100%', maxWidth: '500px' }}>
              {/* Button 1: AI Scan */}
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} style={{ flex: 1, minWidth: '180px' }}>
                <Link
                  href="/plant-doctor"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.65rem 1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(82, 183, 136, 0.2) 0%, rgba(27, 67, 50, 0.4) 100%)',
                    border: '1px solid #52B788',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    boxShadow: '0 6px 18px rgba(82, 183, 136, 0.2)',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      backgroundColor: '#52B788',
                      color: '#070D09',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Stethoscope size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>AI Leaf Scanner</div>
                    <div style={{ fontSize: '0.7rem', color: '#A7F3D0' }}>Instant diagnosis &amp; cure</div>
                  </div>
                </Link>
              </motion.div>

              {/* Button 2: Plant Quiz */}
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} style={{ flex: 1, minWidth: '180px' }}>
                <Link
                  href="/quiz"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.65rem 1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #C86D51 0%, #F4A261 100%)',
                    border: '1px solid #F4A261',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    boxShadow: '0 6px 18px rgba(200, 109, 81, 0.35)',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.25)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>Plant Finder Quiz</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255, 255, 255, 0.9)' }}>Match light, pets &amp; space</div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* 🏛️ 3. HIGH-CONTRAST MAIN 4-COLUMN GRID */}
      <div style={{ padding: 'clamp(2.5rem, 5vw, 4rem) 0 clamp(2rem, 3vw, 2.5rem) 0', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: '2.5rem 2.25rem',
              alignItems: 'start',
            }}
          >
            {/* Column 1: Brand & Vibrant Newsletter */}
            <div style={{ width: '100%', maxWidth: '340px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.15rem' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '2px solid #F4A261',
                    boxShadow: '0 0 18px rgba(244, 162, 97, 0.4)',
                  }}
                >
                  <Image
                    src={logoImg}
                    alt="Grow Naturals"
                    width={46}
                    height={46}
                    unoptimized
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "'Outfit', var(--font-outfit), sans-serif",
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '0.04em',
                      display: 'block',
                      lineHeight: 1.1,
                    }}
                  >
                    GROW NATURALS
                  </span>
                  <span
                    style={{
                      fontSize: '0.625rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.18em',
                      color: '#F4A261',
                      fontWeight: 800,
                      display: 'block',
                      marginTop: '3px',
                    }}
                  >
                    Botanical Luxury Nursery
                  </span>
                </div>
              </div>

              <p style={{ color: '#94A3B8', fontSize: '0.865rem', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                Purveyors of elevated botanical living, rare specimen flora, Tuscan terracotta, and bespoke estate landscape masteries.
              </p>

              {/* Bold Newsletter Box */}
              <div
                style={{
                  padding: '1.1rem',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(244, 162, 97, 0.3)',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
                  marginBottom: '1.35rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.55rem' }}>
                  <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#F4A261', fontWeight: 800 }}>
                    Botanical Society
                  </span>
                  <span style={{ fontSize: '0.625rem', color: '#070D09', fontWeight: 800, backgroundColor: '#52B788', padding: '2px 7px', borderRadius: '4px' }}>
                    10% PRIVILEGE
                  </span>
                </div>

                {subscribed ? (
                  <div style={{ fontSize: '0.8rem', color: '#52B788', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                    <CheckCircle2 size={16} />
                    <span>Enrolled! Check your inbox for code.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} style={{ position: 'relative', display: 'flex' }}>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.65rem 2.5rem 0.65rem 0.95rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '999px',
                        color: '#FFFFFF',
                        fontSize: '0.8rem',
                        outline: 'none',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = '#F4A261')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)')}
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      style={{
                        position: 'absolute',
                        right: '4px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'linear-gradient(135deg, #C86D51, #F4A261)',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 10px rgba(200, 109, 81, 0.4)',
                      }}
                    >
                      <ArrowRight size={14} />
                    </button>
                  </form>
                )}
              </div>

              {/* Bold Social Icons */}
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { icon: Camera, label: 'Instagram', href: 'https://instagram.com' },
                  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/919876543210' },
                  { icon: Globe, label: 'Website', href: '#' },
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'all 200ms ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#C86D51';
                        e.currentTarget.style.borderColor = '#C86D51';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                        e.currentTarget.style.transform = 'none';
                      }}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Botanical Catalog */}
            <div>
              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#F4A261',
                  marginBottom: '1.15rem',
                }}
              >
                Botanical Catalog
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { label: 'All Living Plants', href: '/products' },
                  { label: 'Exotic Phalaenopsis Orchids', href: '/category/flowers?subcategory=exotic-orchids' },
                  { label: 'Artisanal Tuscan Terracotta', href: '/category/pots?subcategory=terracotta-pots' },
                  { label: 'Architectural Specimen Trees', href: '/category/landscaping?subcategory=specimen-trees' },
                  { label: 'Air-Purifying Botanicals', href: '/products' },
                  { label: 'Curated Sanctuary Sets', href: '/products' },
                ].map((item, idx) => {
                  const itemKey = `cat-${idx}`;
                  const isHovered = hoveredLink === itemKey;
                  return (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHoveredLink(itemKey)}
                        onMouseLeave={() => setHoveredLink(null)}
                        style={{
                          color: isHovered ? '#F4A261' : '#E2E8F0',
                          fontSize: '0.85rem',
                          fontWeight: isHovered ? 600 : 400,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 180ms ease',
                          transform: isHovered ? 'translateX(5px)' : 'none',
                        }}
                      >
                        <ChevronRight size={13} color="#F4A261" style={{ opacity: isHovered ? 1 : 0.4 }} />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 3: Client Services */}
            <div>
              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#52B788',
                  marginBottom: '1.15rem',
                }}
              >
                Client Services
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { label: '60-Second Plant Matcher', href: '/quiz' },
                  { label: 'AI Plant Doctor Diagnostic', href: '/plant-doctor' },
                  { label: '3D Architectural Landscape CAD', href: '/services' },
                  { label: 'Terrace & Balcony Garden Oasis', href: '/services' },
                  { label: 'Mature Specimen Crane Planting', href: '/services' },
                  { label: 'Landscape Project Gallery', href: '/gallery' },
                ].map((item, idx) => {
                  const itemKey = `serv-${idx}`;
                  const isHovered = hoveredLink === itemKey;
                  return (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHoveredLink(itemKey)}
                        onMouseLeave={() => setHoveredLink(null)}
                        style={{
                          color: isHovered ? '#52B788' : '#E2E8F0',
                          fontSize: '0.85rem',
                          fontWeight: isHovered ? 600 : 400,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 180ms ease',
                          transform: isHovered ? 'translateX(5px)' : 'none',
                        }}
                      >
                        <ChevronRight size={13} color="#52B788" style={{ opacity: isHovered ? 1 : 0.4 }} />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Column 4: Concierge Desk */}
            <div>
              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#FFFFFF',
                  marginBottom: '1.15rem',
                }}
              >
                Concierge Desk
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '1.35rem' }}>
                <Link
                  href="/location"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#CBD5E1', textDecoration: 'none' }}
                >
                  <MapPin size={15} color="#F4A261" style={{ flexShrink: 0 }} />
                  <span>19/7, 80 FEET ROAD, Anna Salai, KK Nagar, Tamil Nadu 625020</span>
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', textDecoration: 'none', fontWeight: 600 }}
                >
                  <Phone size={15} color="#25D366" style={{ flexShrink: 0 }} />
                  <span>+91 98765 43210 (WhatsApp)</span>
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={15} color="#F4A261" style={{ flexShrink: 0 }} />
                  <span>concierge@grownaturals.com</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <Link
                  href="/track-order"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0.5rem 0.95rem',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(244, 162, 97, 0.15)',
                    border: '1px solid rgba(244, 162, 97, 0.4)',
                    color: '#F4A261',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    transition: 'all 180ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#F4A261';
                    e.currentTarget.style.color = '#070D09';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(244, 162, 97, 0.15)';
                    e.currentTarget.style.color = '#F4A261';
                  }}
                >
                  <Truck size={14} />
                  <span>Track Live Order</span>
                </Link>

                <Link
                  href="/location"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0.5rem 0.95rem',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(82, 183, 136, 0.15)',
                    border: '1px solid rgba(82, 183, 136, 0.4)',
                    color: '#52B788',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    transition: 'all 180ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#52B788';
                    e.currentTarget.style.color = '#070D09';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(82, 183, 136, 0.15)';
                    e.currentTarget.style.color = '#52B788';
                  }}
                >
                  <Compass size={14} />
                  <span>Nursery Map</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 📄 4. HIGH-CONTRAST BOTTOM LEGAL STRIP */}
      <div
        style={{
          padding: '1.1rem 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: '#040805',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              fontSize: '0.8rem',
              color: '#94A3B8',
            }}
          >
            <div>© {new Date().getFullYear()} Grow Naturals Private Limited. All rights reserved.</div>

            <div style={{ display: 'flex', gap: '1.35rem', flexWrap: 'wrap', fontWeight: 500 }}>
              {[
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Shipping & Returns', href: '/shipping-returns' },
                { label: 'FAQs', href: '/faq' },
                { label: 'Contact Concierge', href: '/contact' },
              ].map((legal, idx) => (
                <Link
                  key={idx}
                  href={legal.href}
                  style={{ color: '#CBD5E1', textDecoration: 'none', transition: 'color 180ms ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#F4A261')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#CBD5E1')}
                >
                  {legal.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
