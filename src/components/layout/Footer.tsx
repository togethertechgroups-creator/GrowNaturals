'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Instagram,
  MessageCircle,
  Globe,
  CheckCircle2,
  Truck,
  Camera,
} from 'lucide-react';
import logoImg from '@/assets/grownaturalslogo.jpeg';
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

  const handlePreviewClick = (e: React.MouseEvent, featureName?: string) => {
    e.preventDefault();
    if (featureName) {
      showToast(`${featureName} is locked in preview mode.`, 'info');
    }
  };

  const tickerItems = [
    { text: 'PLANTS GROW PEOPLE • PEOPLE GROW PLANTS', icon: '🌿' },
    { text: '500+ NURSERY ACCLIMATIZED SPECIES', icon: '🌺' },
    { text: '24/7 AI PLANT DISEASE SCANNER', icon: '🩺' },
    { text: '100% TRANSIT GUARANTEE', icon: '🛡️' },
    { text: '3D CAD LANDSCAPE ARCHITECTURE', icon: '🏛️' },
    { text: 'ARTISANAL TUSCAN POTTERY', icon: '🏺' },
    { text: 'COMPLIMENTARY DELIVERY ABOVE ₹999', icon: '🚚' },
  ];

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: '#091F13',
        color: '#FFFFFF',
        width: '100%',
        marginTop: 'clamp(2rem, 4vw, 3.5rem)',
        overflow: 'hidden',
      }}
    >
      {/* 🌊 1. CURVED ORGANIC TRANSITION WAVE */}
      <div
        style={{
          lineHeight: 0,
          overflow: 'hidden',
          width: '100%',
          backgroundColor: 'var(--color-background, #F9F8F3)',
        }}
      >
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', width: '100%', height: 'auto', minHeight: '36px' }}
        >
          <path
            d="M0,32 C280,75 520,10 800,45 C1080,80 1280,18 1440,48 L1440,80 L0,80 Z"
            fill="#091F13"
          />
        </svg>
      </div>

      {/* 🎡 2. CONTINUOUS INFINITE BOTANICAL MARQUEE TICKER */}
      <div
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(27, 67, 50, 0.45)',
          padding: '0.75rem 0',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          position: 'relative',
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '3rem',
          }}
        >
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#EAF4EE',
                textTransform: 'uppercase',
              }}
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
              <span style={{ color: '#F4A261', opacity: 0.6 }}>✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 🌿 3. DYNAMIC CARE & INNOVATION BANNER */}
      <div
        style={{
          background: 'radial-gradient(ellipse at 85% 20%, rgba(45, 106, 79, 0.4) 0%, rgba(9, 31, 19, 0.95) 75%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: 'clamp(2rem, 4vw, 3rem) 0',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.75rem',
              alignItems: 'center',
            }}
          >
            {/* Left Kicker & Pitch */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(82, 183, 136, 0.15)',
                  border: '1px solid rgba(82, 183, 136, 0.3)',
                  color: '#52B788',
                  fontSize: '0.71875rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: '#52B788',
                    display: 'inline-block',
                    boxShadow: '0 0 8px #52B788',
                  }}
                />
                <span>Live Botanical Concierge</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                  margin: 0,
                  marginBottom: '0.5rem',
                }}
              >
                Stuck with Plant Care? We&apos;re Here to Help.
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.82)', margin: 0, lineHeight: 1.55, maxWidth: '500px' }}>
                Instant AI leaf disease diagnosis with cure guides, plus direct WhatsApp access to certified senior horticulturists.
              </p>
            </div>

            {/* Right Action Cards */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'flex-start' }}>
              <a
                href="#"
                onClick={(e) => handlePreviewClick(e, 'AI Plant Doctor')}
                style={{
                  flex: '1 1 220px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '1rem 1.15rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  transition: 'all 200ms ease',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: '#1B4332',
                    color: '#52B788',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '1px solid rgba(82, 183, 136, 0.4)',
                  }}
                >
                  <Camera size={18} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#FFFFFF' }}>Scan Leaf Photo</span>
                    <span style={{ fontSize: '0.58rem', padding: '1px 5px', borderRadius: '4px', backgroundColor: '#F8ECE7', color: '#C86D51', fontWeight: 800 }}>AI</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.72)', display: 'block' }}>Instant disease & care cure</span>
                </div>
              </a>

              <a
                href="#"
                onClick={(e) => handlePreviewClick(e, 'Plant Finder Quiz')}
                style={{
                  flex: '1 1 220px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '1rem 1.15rem',
                  backgroundColor: 'rgba(200, 109, 81, 0.12)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(200, 109, 81, 0.35)',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  transition: 'all 200ms ease',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: '#C86D51',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={18} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#FFFFFF' }}>Plant Finder Quiz</span>
                    <span style={{ fontSize: '0.58rem', padding: '1px 5px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF', fontWeight: 800 }}>60s</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.72)', display: 'block' }}>Match room light & pets</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 🏛️ 4. MAIN INTEGRATED FOOTER CONTENT GRID */}
      <div style={{ padding: 'clamp(2.5rem, 4vw, 3.5rem) 0 clamp(1.5rem, 3vw, 2.25rem) 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '2.5rem 2rem',
              alignItems: 'start',
            }}
          >
            {/* Column 1: Brand Identity & Interactive Subscription */}
            <div style={{ maxWidth: '340px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.15rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <Image
                    src={logoImg}
                    alt="Grow Naturals"
                    width={44}
                    height={44}
                    unoptimized
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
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
                      fontSize: '0.6rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.16em',
                      color: '#F4A261',
                      fontWeight: 700,
                    }}
                  >
                    Botanical Luxury Nursery
                  </span>
                </div>
              </div>

              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.72)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  marginBottom: '1.25rem',
                }}
              >
                Purveyors of elevated botanical living, rare blooming orchids, artisanal Tuscan terracotta, and bespoke estate landscape masteries.
              </p>

              {/* Interactive Newsletter Box */}
              <div
                style={{
                  padding: '1rem',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  marginBottom: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                  <span style={{ fontSize: '0.71875rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#F4A261', fontWeight: 800 }}>
                    Botanical Society
                  </span>
                  <span style={{ fontSize: '0.625rem', color: '#52B788', fontWeight: 700, backgroundColor: 'rgba(82, 183, 136, 0.15)', padding: '1px 5px', borderRadius: '4px' }}>
                    10% OFF
                  </span>
                </div>

                {subscribed ? (
                  <div
                    style={{
                      padding: '0.6rem 0.75rem',
                      backgroundColor: 'rgba(45, 106, 79, 0.4)',
                      border: '1px solid #2D6A4F',
                      borderRadius: '8px',
                      color: '#EAF4EE',
                      fontSize: '0.78125rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <CheckCircle2 size={14} color="#52B788" />
                    <span>You&apos;re enrolled in the Society!</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem 2.6rem 0.6rem 0.85rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '999px',
                        color: '#FFFFFF',
                        fontSize: '0.78125rem',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      style={{
                        position: 'absolute',
                        right: '4px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: '#C86D51',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '50%',
                        width: '28px',
                        height: '28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <ArrowRight size={13} />
                    </button>
                  </form>
                )}
              </div>

              {/* Social Channels */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {[
                  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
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
                        width: '34px',
                        height: '34px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'all 180ms ease',
                      }}
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Botanical Catalog */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1.15rem' }}>
                <span style={{ color: '#F4A261' }}>🌿</span>
                <h4
                  style={{
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    margin: 0,
                    letterSpacing: '0.03em',
                  }}
                >
                  Botanical Catalog
                </h4>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0, margin: 0 }}>
                {[
                  { label: 'All Living Plants', tag: '500+' },
                  { label: 'Exotic Phalaenopsis Orchids', tag: 'Orchid' },
                  { label: 'Artisanal Tuscan Terracotta' },
                  { label: 'Architectural Specimen Trees' },
                  { label: 'Air-Purifying Botanicals' },
                  { label: 'Curated Sanctuary Sets' },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      onClick={(e) => handlePreviewClick(e, item.label)}
                      style={{
                        color: 'rgba(255, 255, 255, 0.75)',
                        fontSize: '0.8125rem',
                        fontWeight: 400,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'color 180ms ease',
                      }}
                    >
                      <span>{item.label}</span>
                      {item.tag && (
                        <span style={{ fontSize: '0.55rem', fontWeight: 800, padding: '1px 5px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#EAF4EE' }}>
                          {item.tag}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Client Services */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1.15rem' }}>
                <span style={{ color: '#F4A261' }}>🏛️</span>
                <h4
                  style={{
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    margin: 0,
                    letterSpacing: '0.03em',
                  }}
                >
                  Client Services
                </h4>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0, margin: 0 }}>
                <li>
                  <a
                    href="#"
                    onClick={(e) => handlePreviewClick(e, 'Plant Finder Quiz')}
                    style={{
                      color: '#F4A261',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      textDecoration: 'none',
                    }}
                  >
                    <Sparkles size={13} />
                    <span>60-Second Plant Matcher</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) => handlePreviewClick(e, 'AI Plant Doctor')}
                    style={{
                      color: '#52B788',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      textDecoration: 'none',
                    }}
                  >
                    <Stethoscope size={13} />
                    <span>AI Plant Doctor Diagnostic</span>
                  </a>
                </li>
                {[
                  { label: '3D Architectural Landscape CAD' },
                  { label: 'Terrace & Balcony Garden Oasis' },
                  { label: 'Mature Specimen Crane Planting' },
                  { label: 'Landscape Project Gallery' },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      onClick={(e) => handlePreviewClick(e, item.label)}
                      style={{
                        color: 'rgba(255, 255, 255, 0.75)',
                        fontSize: '0.8125rem',
                        fontWeight: 400,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Sanctuary Locator & Concierge Desk */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1.15rem' }}>
                <span style={{ color: '#F4A261' }}>📍</span>
                <h4
                  style={{
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    margin: 0,
                    letterSpacing: '0.03em',
                  }}
                >
                  Concierge Desk
                </h4>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.75)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <MapPin size={14} color="#F4A261" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>Grow Naturals Nursery, Green Valley Road</span>
                </div>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255, 255, 255, 0.9)', textDecoration: 'none' }}
                >
                  <Phone size={14} color="#25D366" style={{ flexShrink: 0 }} />
                  <span>+91 98765 43210 (WhatsApp Desk)</span>
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={14} color="#F4A261" style={{ flexShrink: 0 }} />
                  <span>concierge@grownaturals.com</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <a
                  href="#"
                  onClick={(e) => handlePreviewClick(e, 'Order Tracking')}
                  style={{
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.78125rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Truck size={13} color="#F4A261" />
                    <span>Track Live Order</span>
                  </div>
                  <ArrowRight size={12} color="#F4A261" />
                </a>

                <a
                  href="#"
                  onClick={(e) => handlePreviewClick(e, 'Nursery Locator')}
                  style={{
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.78125rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={13} color="#52B788" />
                    <span>Nursery & Studio Map</span>
                  </div>
                  <ArrowRight size={12} color="#52B788" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 📄 5. COMPACT & CLEAN BOTTOM COPYRIGHT & LEGAL BAR */}
      <div style={{ padding: '0.9rem 0', backgroundColor: '#05140C', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              fontSize: '0.78125rem',
              color: 'rgba(255, 255, 255, 0.6)',
            }}
          >
            <div>
              © {new Date().getFullYear()} Grow Naturals Private Limited. All rights reserved.
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontWeight: 500 }}>
              <a href="#" onClick={(e) => handlePreviewClick(e, 'Privacy Policy')} style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'none' }}>
                Privacy Policy
              </a>
              <a href="#" onClick={(e) => handlePreviewClick(e, 'Terms of Service')} style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'none' }}>
                Terms of Service
              </a>
              <a href="#" onClick={(e) => handlePreviewClick(e, 'Shipping & Returns')} style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'none' }}>
                Shipping & Returns
              </a>
              <a href="#" onClick={(e) => handlePreviewClick(e, 'FAQs')} style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'none' }}>
                FAQs
              </a>
              <a href="#" onClick={(e) => handlePreviewClick(e, 'Contact Concierge')} style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'none' }}>
                Contact Concierge
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
