'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Leaf,
  TreeDeciduous,
  Compass,
  Layers,
  Trees,
  Sprout,
  RotateCcw,
  MessageCircle,
  Flower2,
  Box,
} from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ui/ProductCard';
import { ScrollReplayVideo } from '@/components/ui/ScrollReplayVideo';

// Animation Variants for smooth unified transitions
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function HomePage() {
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Parallax Scroll Tracking for Hero & Landscaping sections
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVideoY = useTransform(heroScroll, [0, 1], [0, 45]);
  const heroBgGlowScale = useTransform(heroScroll, [0, 1], [1, 1.25]);

  const landscapeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: landscapeScroll } = useScroll({
    target: landscapeRef,
    offset: ['start end', 'end start'],
  });
  const landscapeVideoY = useTransform(landscapeScroll, [0, 1], [-25, 25]);

  useEffect(() => {
    async function loadData() {
      try {
        const prodRes = await fetch('/api/products?featured=true');
        const prodData = await prodRes.json();

        if (prodData.success) {
          setBestsellers(prodData.products.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to load storefront data', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const scrollToSection = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-background)', overflow: 'hidden' }}>

      {/* =========================================================================
          1. HERO SECTION — ASYMMETRIC BOTANICAL SANCTUARY WITH PARALLAX MOTION
          ========================================================================= */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #2A6449 0%, #1E4D36 45%, #163E2B 80%, #0F3020 100%)',
          color: '#FFFFFF',
          paddingTop: 'clamp(2rem, 3.5vw, 3rem)',
          paddingBottom: 'clamp(2rem, 3.5vw, 3rem)',
          overflow: 'hidden',
        }}
      >
        {/* Organic Background Parallax Glow */}
        <motion.div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(45, 106, 79, 0.4) 0%, rgba(9, 32, 20, 0) 70%)',
            pointerEvents: 'none',
            scale: heroBgGlowScale,
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(1.5rem, 4vw, 3.5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left: Asymmetric Editorial Typography with Staggered Entrance */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.h1
                variants={fadeInUp}
                className="display-title font-rallomy"
                style={{
                  fontFamily: 'var(--font-mitshuka)',
                  color: '#FFFFFF',
                  marginBottom: '0.85rem',
                  maxWidth: '560px',
                  lineHeight: 1.1,
                  fontSize: 'clamp(2.8rem, 5vw, 4rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                }}
              >
                Living Art for
                <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-nature)', fontStyle: 'normal', fontWeight: 400, color: '#F4A261' }}>
                  Sanctuary Spaces
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.05rem',
                  fontWeight: 300,
                  lineHeight: 1.65,
                  color: 'rgba(255, 255, 255, 0.88)',
                  maxWidth: '480px',
                  marginBottom: '1.25rem',
                  letterSpacing: '0.01em',
                }}
              >
                Curated exotic flora, handcrafted architectural planters, and bespoke landscape design — created to elevate your living environment.
              </motion.p>

              {/* Asymmetric CTA Pairing */}
              <motion.div
                variants={fadeInUp}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  flexWrap: 'wrap',
                  marginBottom: '1.5rem',
                }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href="#bestsellers"
                    onClick={(e) => scrollToSection(e, '#bestsellers')}
                    className="btn btn-accent btn-lg"
                    style={{ borderRadius: 'var(--radius-full)', padding: '0.85rem 2rem', backgroundColor: '#C86D51', border: 'none', boxShadow: '0 8px 24px rgba(200, 109, 81, 0.35)', textDecoration: 'none' }}
                  >
                    Explore Collection
                  </a>
                </motion.div>
                <motion.div whileHover={{ x: 4 }}>
                  <a
                    href="#disciplines"
                    onClick={(e) => scrollToSection(e, '#disciplines')}
                    className="btn-editorial-link"
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500, color: '#FFFFFF', textDecoration: 'none' }}
                  >
                    <span>Curated Disciplines</span>
                    <ArrowRight size={15} color="#F4A261" />
                  </a>
                </motion.div>
              </motion.div>

              {/* Subtle Heritage Proof Points */}
              <motion.div
                variants={fadeInUp}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, auto)',
                  gap: '2.5rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                  paddingTop: '1rem',
                  maxWidth: '480px',
                }}
              >
                {[
                  { title: '500+', label: 'Curated Species' },
                  { title: '100%', label: 'Safe Transit Guarantee' },
                  { title: 'AI Care', label: '24/7 Plant Doctor' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <strong style={{ display: 'block', fontSize: '1.5rem', fontFamily: 'var(--font-rallomy)', fontWeight: 500, color: '#FFFFFF' }}>{stat.title}</strong>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.03em', fontWeight: 400 }}>{stat.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Organic Leaf-Masked Visual Composition */}
            <motion.div
              style={{ position: 'relative', display: 'flex', justifyContent: 'center', y: heroVideoY }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                style={{ width: '100%', maxWidth: '520px' }}
              >
                <motion.div
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="organic-mask-leaf"
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 'clamp(380px, 50vw, 540px)',
                    boxShadow: 'var(--shadow-elevated)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    overflow: 'hidden',
                  }}
                >
                  <ScrollReplayVideo src="/assets/herobgvd.mp4" />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(13, 40, 24, 0.6) 0%, transparent 60%)',
                      pointerEvents: 'none',
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* Floating Overlapping Organic Specimen Tag */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, scale: 1.03 }}
                style={{
                  position: 'absolute',
                  bottom: '-15px',
                  left: '5%',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(12px)',
                  color: 'var(--color-primary-dark)',
                  padding: '1rem 1.35rem',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-hover)',
                  border: '1px solid var(--color-border-light)',
                  maxWidth: '220px',
                  zIndex: 3,
                }}
              >
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '2px' }}>
                  Nursery Acclimatized
                </span>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', display: 'block', lineHeight: 1.3 }}>
                  Monstera Deliciosa Variegata
                </strong>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* 🌿 Curved SVG Wave Divider 1 */}
        <div
          style={{
            position: 'absolute',
            bottom: '-2px',
            left: 0,
            right: 0,
            lineHeight: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '40px', transform: 'translateY(1px)' }}
          >
            <path
              d="M0,40 C320,95 480,10 800,55 C1120,100 1320,25 1440,65 L1440,120 L0,120 Z"
              fill="var(--color-background)"
              stroke="none"
            />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          2. BESPOKE CLIENT SERVICES & BOTANICAL MASTERIES
          ========================================================================= */}
      <section id="services" className="section" style={{ position: 'relative', backgroundColor: 'var(--color-background)' }}>
        <div className="container">
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.35 }}
            style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -15, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="editorial-kicker editorial-kicker-terracotta"
              style={{ marginBottom: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <Compass size={15} />
              <span>Bespoke Client Services</span>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.12,
                  },
                },
              }}
              style={{
                fontFamily: 'var(--font-mitshuka), var(--font-serif)',
                fontSize: 'var(--font-size-h2)',
                color: '#0D2818',
                fontWeight: 600,
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.35em',
                overflow: 'hidden',
                paddingBottom: '0.15em',
              }}
            >
              {['End-to-End', 'Botanical', '&', 'Landscape', 'Architecture'].map((word, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  style={{ display: 'inline-block', color: '#0D2818' }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.05rem',
                color: '#2D3748',
                maxWidth: '580px',
                margin: '0.75rem auto 0 auto',
                fontWeight: 400,
                lineHeight: 1.65,
              }}
            >
              From 3D CAD architectural modeling to white-glove estate garden management, our senior horticulturists handle every detail.
            </motion.p>
          </motion.div>

          {/* 4 Client Services Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                icon: Layers,
                badgeBg: 'var(--color-primary-subtle)',
                iconColor: 'var(--color-primary)',
                accentBorder: 'var(--color-primary)',
                title: '3D Architectural CAD Landscape Design',
                desc: 'Photo-realistic 3D walkthroughs of canopy growth, lighting, pathways, and terrace garden designs before installation.',
              },
              {
                icon: Compass,
                badgeBg: 'var(--color-accent-light)',
                iconColor: 'var(--color-accent)',
                accentBorder: 'var(--color-accent)',
                title: 'On-Site Micro-Climate & Soil Audit',
                desc: 'Light-meter trajectory mapping, structural weight assessments for rooftops, and soil pH & fertility analysis.',
              },
              {
                icon: Trees,
                badgeBg: 'var(--color-accent-gold-soft)',
                iconColor: 'var(--color-accent-gold)',
                accentBorder: 'var(--color-accent-gold)',
                title: 'Mature Specimen Tree Crane Logistics',
                desc: 'Hand-selected 12-foot acclimatized palms and rare specimen foliage with certified crane lifts and installation.',
              },
              {
                icon: ShieldCheck,
                badgeBg: 'var(--color-primary-subtle)',
                iconColor: 'var(--color-primary)',
                accentBorder: 'var(--color-primary)',
                title: 'White-Glove Estate Concierge Maintenance',
                desc: 'Fortnightly botanist visits, microbial organic feeding, irrigation sensor calibration, and plant replacement coverage.',
              },
            ].map((service, index) => {
              const IconComp = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="service-hover-card"
                  style={{
                    borderTop: `4px solid ${service.accentBorder}`,
                  }}
                >
                  <div className="hover-content">
                    <div>
                      <div
                        className="icon-badge"
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '14px',
                          backgroundColor: service.badgeBg,
                          color: service.iconColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '1.25rem',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                        }}
                      >
                        <IconComp size={22} />
                      </div>
                      <h3
                        className="service-title"
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.15rem',
                          color: '#0D2818',
                          marginBottom: '0.75rem',
                          fontWeight: 700,
                          lineHeight: 1.35,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {service.title}
                      </h3>
                      <p
                        className="service-desc"
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.925rem',
                          color: '#374151',
                          lineHeight: 1.6,
                          fontWeight: 400,
                          marginBottom: '1.5rem',
                        }}
                      >
                        {service.desc}
                      </p>
                    </div>

                    <div>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="service-link-btn"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '0.55rem 1.15rem',
                          borderRadius: '999px',
                          backgroundColor: service.badgeBg,
                          color: service.iconColor,
                          fontSize: '0.8125rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          textDecoration: 'none',
                        }}
                      >
                        <span>Inquire Service</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* =========================================================================
          3. CATEGORIES — ASYMMETRIC FEATURED BOTANICAL DISCIPLINES
          ========================================================================= */}
      <section id="disciplines" className="section" style={{ backgroundColor: 'var(--color-surface-soft)', position: 'relative', overflow: 'hidden' }}>
        
        {/* 🌿 Curved SVG Wave Divider 2 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            lineHeight: 0,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '24px' }}
          >
            <path
              d="M0,0 C480,50 960,10 1440,40 L1440,0 L0,0 Z"
              fill="var(--color-background)"
            />
          </svg>
        </div>

        <div className="container" style={{ paddingTop: '1.5rem', position: 'relative', zIndex: 2 }}>
          
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}
          >
            <div>
              <div className="editorial-kicker" style={{ marginBottom: '0.5rem' }}>
                <TreeDeciduous size={14} color="var(--color-accent-gold)" />
                <span>Curated Disciplines</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)' }}>
                Explore by Botanical Living
              </h2>
            </div>
            <motion.div whileHover={{ x: 4 }}>
              <a href="#bestsellers" onClick={(e) => scrollToSection(e, '#bestsellers')} className="btn btn-secondary btn-sm" style={{ gap: '6px', textDecoration: 'none' }}>
                <span>View Bestsellers</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>
          </motion.div>

          {/* Sculptural Botanical Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.25rem',
              alignItems: 'stretch',
            }}
          >
            {/* Discipline 1: Flowers & Blooming */}
            <motion.div
              variants={fadeInUp}
              whileHover="hover"
              initial="rest"
              animate="rest"
              style={{ position: 'relative' }}
            >
              <div style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <motion.div
                  variants={{
                    rest: { y: 0, scale: 1, boxShadow: '0 12px 32px rgba(24, 8, 14, 0.15)', border: '1.5px solid rgba(255, 255, 255, 0.3)' },
                    hover: { y: -10, scale: 1.01, boxShadow: '0 28px 54px -10px rgba(200, 109, 81, 0.45)', border: '2px solid #C86D51' },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%',
                    minHeight: '490px',
                    position: 'relative',
                    borderRadius: '64px 64px 20px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '3rem 2.25rem 2.5rem 2.25rem',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <Image
                      src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1000&q=85"
                      alt="Flowers & Blooming Category"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(20, 10, 15, 0.15) 0%, rgba(45, 18, 25, 0.48) 50%, rgba(24, 8, 14, 0.95) 100%)',
                      zIndex: 1,
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: '24px',
                      left: '24px',
                      zIndex: 3,
                      backgroundColor: '#FFFFFF',
                      color: '#181D1A',
                      padding: '0.45rem 1rem 0.45rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: '#F8ECE7',
                        color: '#C86D51',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Flower2 size={14} />
                    </div>
                    <span>Flowers & Flora</span>
                  </div>

                  <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#F4A261', fontWeight: 700, display: 'block', marginBottom: '0.35rem' }}>
                      Featured Flora
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-mitshuka), var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem', fontWeight: 700, lineHeight: 1.25 }}>
                      Flowers & Blooming Perennials
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.92)', lineHeight: 1.55, margin: 0, fontWeight: 400 }}>
                      Exotic Phalaenopsis orchids, peace lilies, and fragrant indoor blossoms nurtured for extended bloom cycles.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Discipline 2: Pots & Terracotta */}
            <motion.div
              variants={fadeInUp}
              whileHover="hover"
              initial="rest"
              animate="rest"
              style={{ position: 'relative' }}
            >
              <div style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <motion.div
                  variants={{
                    rest: { y: 0, scale: 1, boxShadow: '0 12px 32px rgba(28, 14, 5, 0.15)', border: '1.5px solid rgba(255, 255, 255, 0.3)' },
                    hover: { y: -10, scale: 1.01, boxShadow: '0 28px 54px -10px rgba(212, 139, 56, 0.45)', border: '2px solid #D48B38' },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%',
                    minHeight: '490px',
                    position: 'relative',
                    borderRadius: '64px 20px 64px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '3rem 2.25rem 2.5rem 2.25rem',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <Image
                      src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85"
                      alt="Architectural Pots & Planters"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(24, 14, 8, 0.15) 0%, rgba(55, 30, 14, 0.5) 45%, rgba(28, 14, 5, 0.95) 100%)',
                      zIndex: 1,
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: '24px',
                      left: '24px',
                      zIndex: 3,
                      backgroundColor: '#FFFFFF',
                      color: '#181D1A',
                      padding: '0.45rem 1rem 0.45rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: '#FAF2E6',
                        color: '#D48B38',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box size={14} />
                    </div>
                    <span>Pots & Planters</span>
                  </div>

                  <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E76F51', fontWeight: 700, display: 'block', marginBottom: '0.35rem' }}>
                      Artisanal Stoneware
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-mitshuka), var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem', fontWeight: 700, lineHeight: 1.25 }}>
                      Architectural Pots & Terracotta
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.92)', lineHeight: 1.55, margin: 0, fontWeight: 400 }}>
                      Hand-thrown porous clay urns and UV-stabilized fiberstone statement pieces designed for root breathability.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Discipline 3: Landscaping */}
            <motion.div
              variants={fadeInUp}
              whileHover="hover"
              initial="rest"
              animate="rest"
              style={{ position: 'relative' }}
            >
              <div style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <motion.div
                  variants={{
                    rest: { y: 0, scale: 1, boxShadow: '0 12px 32px rgba(6, 20, 12, 0.15)', border: '1.5px solid rgba(255, 255, 255, 0.3)' },
                    hover: { y: -10, scale: 1.01, boxShadow: '0 28px 54px -10px rgba(37, 211, 102, 0.45)', border: '2px solid #25D366' },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%',
                    minHeight: '490px',
                    position: 'relative',
                    borderRadius: '20px 64px 20px 64px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '3rem 2.25rem 2.5rem 2.25rem',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <Image
                      src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1000&q=85"
                      alt="Landscape Architecture & Specimen Trees"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(8, 22, 14, 0.15) 0%, rgba(18, 48, 30, 0.5) 45%, rgba(6, 20, 12, 0.95) 100%)',
                      zIndex: 1,
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: '24px',
                      left: '24px',
                      zIndex: 3,
                      backgroundColor: '#FFFFFF',
                      color: '#181D1A',
                      padding: '0.45rem 1rem 0.45rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: '#EAF4EE',
                        color: '#1B4332',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trees size={14} />
                    </div>
                    <span>Trees & Landscaping</span>
                  </div>

                  <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#52B788', fontWeight: 700, display: 'block', marginBottom: '0.35rem' }}>
                      Estate Masteries
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-mitshuka), var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem', fontWeight: 700, lineHeight: 1.25 }}>
                      Landscaping & Specimen Trees
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.92)', lineHeight: 1.55, margin: 0, fontWeight: 400 }}>
                      Architectural 3D landscape design, mature date palms, and terrace sanctuary installations.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          4. BESTSELLING BOTANICALS WITH STAGGERED PRODUCT CARDS
          ========================================================================= */}
      <section id="bestsellers" className="section" style={{ backgroundColor: 'var(--color-background)' }}>
        <div className="container">
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}
          >
            <div>
              <div className="editorial-kicker" style={{ marginBottom: '0.5rem' }}>
                <Leaf size={14} color="var(--color-accent-gold)" />
                <span>Nursery Acclimatized</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)' }}>
                Bestselling Botanical Specimens
              </h2>
            </div>
            <motion.div whileHover={{ x: 4 }}>
              <a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="btn btn-secondary btn-sm" style={{ gap: '6px', textDecoration: 'none' }}>
                <span>Explore Services</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>
          </motion.div>

          {isLoading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} style={{ height: '340px', backgroundColor: 'var(--color-surface)', borderRadius: '16px' }} />
              ))}
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {bestsellers.map((product) => (
                <motion.div key={product.id} variants={fadeInUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}

        </div>
      </section>

      {/* =========================================================================
          5. BESPOKE LANDSCAPING SHOWCASE WITH SCROLL PARALLAX
          ========================================================================= */}
      <section
        ref={landscapeRef}
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #2A6449 0%, #1E4D36 45%, #163E2B 80%, #0F3020 100%)',
          color: '#FFFFFF',
          paddingTop: 'clamp(5rem, 8vw, 8rem)',
          paddingBottom: 'clamp(5rem, 8vw, 8rem)',
          overflow: 'hidden',
        }}
      >
        {/* 🌿 Curved SVG Wave Divider 3 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            lineHeight: 0,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '24px' }}
          >
            <path
              d="M0,0 C360,60 1080,0 1440,50 L1440,0 L0,0 Z"
              fill="var(--color-background)"
            />
          </svg>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(2.5rem, 6vw, 5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left: Asymmetric Frame with Video & Parallax Scroll */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideInLeft}
              style={{ position: 'relative', display: 'flex', justifyContent: 'center', width: '100%', y: landscapeVideoY }}
            >
              <div
                className="organic-mask-leaf"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 'clamp(360px, 45vw, 480px)',
                  boxShadow: 'var(--shadow-elevated)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  overflow: 'hidden',
                }}
              >
                <ScrollReplayVideo src="/assets/landscapingbgvd.mp4" />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(9, 32, 20, 0.5) 0%, transparent 60%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </motion.div>

            {/* Right: Copy & Consultation Action */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="editorial-kicker" style={{ marginBottom: '1rem' }}>
                <Compass size={14} color="var(--color-accent-gold)" />
                <span>Bespoke Architectural Landscaping</span>
              </motion.div>

              <motion.h2 variants={fadeInUp} style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: '#FFFFFF', lineHeight: 1.15, marginBottom: '1.25rem', fontWeight: 600 }}>
                Transforming Outdoor Spaces into Living Works of Art.
              </motion.h2>

              <motion.p variants={fadeInUp} style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.88)', lineHeight: 1.7, marginBottom: '2.5rem', fontWeight: 300 }}>
                From private terrace sanctuaries to grand villa estates, our senior landscape architects combine photo-realistic 3D rendering with mature specimen tree sourcing and micro-drip automated irrigation.
              </motion.p>

              <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href="#services"
                    onClick={(e) => scrollToSection(e, '#services')}
                    className="btn btn-accent btn-lg"
                    style={{ backgroundColor: '#C86D51', border: 'none', boxShadow: '0 8px 24px rgba(200, 109, 81, 0.35)', textDecoration: 'none' }}
                  >
                    Explore Landscaping Services
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. GUARANTEE & TRUST PILLARS
          ========================================================================= */}
      <section className="section-sm" style={{ backgroundColor: 'var(--color-background)', paddingTop: '1.5rem', paddingBottom: '4.5rem' }}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInScale}
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF6F0 60%, #F5EDE2 100%)',
              border: '1px solid #E8DFD3',
              borderRadius: '24px',
              padding: 'clamp(2.25rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem)',
              boxShadow: '0 16px 40px -10px rgba(200, 109, 81, 0.1), 0 4px 14px rgba(0, 0, 0, 0.03)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #1B4332 0%, #C86D51 50%, #D48B38 100%)',
              }}
            />

            <motion.div
              variants={staggerContainer}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '2rem 1.5rem',
                alignItems: 'center',
              }}
            >
              {[
                {
                  icon: Sprout,
                  title: '90-Day Pre-Fertilized Soil',
                  desc: 'Organic bio-nutrient enriched bedding included',
                  badgeBg: '#EAF4EE',
                  iconColor: '#1B4332',
                },
                {
                  icon: ShieldCheck,
                  title: 'Guaranteed Healthy Arrival',
                  desc: 'Custom ventilated wooden crating protection',
                  badgeBg: '#F8ECE7',
                  iconColor: '#C86D51',
                },
                {
                  icon: RotateCcw,
                  title: '14-Day Free Replacement',
                  desc: 'Zero-risk nursery acclimation promise',
                  badgeBg: '#FAF2E6',
                  iconColor: '#D48B38',
                },
                {
                  icon: MessageCircle,
                  title: '24/7 Expert Plant Support',
                  desc: 'Direct WhatsApp horticulturist guidance',
                  badgeBg: '#EAF4EE',
                  iconColor: '#25D366',
                },
              ].map((pillar, idx, arr) => {
                const Icon = pillar.icon;
                const isLast = idx === arr.length - 1;
                return (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    whileHover={{ y: -4 }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      padding: '0.5rem 1rem',
                      borderRight: !isLast ? '1px solid rgba(200, 109, 81, 0.12)' : 'none',
                      transition: 'transform 0.3s ease',
                    }}
                    className={!isLast ? 'trust-divider-desktop' : ''}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        backgroundColor: pillar.badgeBg,
                        border: `1px solid ${pillar.iconColor}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: pillar.iconColor,
                        marginBottom: '1rem',
                        boxShadow: `0 6px 16px ${pillar.iconColor}18`,
                      }}
                    >
                      <Icon size={25} color={pillar.iconColor} />
                    </div>

                    <h4
                      style={{
                        fontFamily: 'var(--font-mitshuka), var(--font-serif)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: '#181D1A',
                        marginBottom: '0.3rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {pillar.title}
                    </h4>

                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.825rem',
                        fontWeight: 400,
                        color: '#526056',
                        margin: 0,
                        lineHeight: 1.45,
                      }}
                    >
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
