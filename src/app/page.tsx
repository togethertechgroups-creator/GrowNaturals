'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  Truck,
  Leaf,
  CheckCircle2,
  TreeDeciduous,
  Droplets,
  Sun,
  Compass,
  Layers,
  Trees,
  Sprout,
  RotateCcw,
  MessageCircle,
} from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ui/ProductCard';
import { ScrollReplayVideo } from '@/components/ui/ScrollReplayVideo';

export default function HomePage() {
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('/api/products?featured=true'),
          fetch('/api/categories'),
        ]);

        const prodData = await prodRes.json();
        const catData = await catRes.json();

        if (prodData.success) {
          setBestsellers(prodData.products.slice(0, 4));
        }
        if (catData.success) {
          setCategories(catData.categories);
        }
      } catch (err) {
        console.error('Failed to load storefront data', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-background)', overflow: 'hidden' }}>

      {/* =========================================================================
          1. HERO SECTION — ASYMMETRIC BOTANICAL SANCTUARY
          ========================================================================= */}
      <section
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-primary-dark)',
          color: '#FFFFFF',
          paddingTop: 'clamp(4.5rem, 8vw, 7.5rem)',
          paddingBottom: 'clamp(5rem, 9vw, 8rem)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Organic Background Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(45, 106, 79, 0.35) 0%, rgba(13, 40, 24, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(2.5rem, 6vw, 5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left: Asymmetric Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="editorial-kicker" style={{ marginBottom: '1.25rem' }}>
                <Leaf size={14} color="var(--color-accent-gold)" />
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.14em', fontSize: '0.75rem' }}>
                  Botanical Luxury & Nursery
                </span>
              </div>

              <h1
                className="display-title font-rallomy"
                style={{
                  fontFamily: 'var(--font-rallomy)',
                  color: '#FFFFFF',
                  marginBottom: '1.25rem',
                  maxWidth: '560px',
                  lineHeight: 1.1,
                  fontSize: 'clamp(2.8rem, 5.2vw, 4.25rem)',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                }}
              >
                Living Art for <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--color-surface-soft)' }}>Sanctuary</span> Spaces.
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.05rem',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: 'rgba(255, 255, 255, 0.78)',
                  maxWidth: '480px',
                  marginBottom: '2.25rem',
                  letterSpacing: '0.01em',
                }}
              >
                Curated exotic flora, handcrafted architectural planters, and bespoke landscape design — created to elevate your living environment.
              </p>

              {/* Asymmetric CTA Pairing */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '2.75rem',
                }}
              >
                <Link href="/products" className="btn btn-accent btn-lg" style={{ borderRadius: 'var(--radius-full)', padding: '1rem 2.25rem' }}>
                  Explore Collection
                </Link>
                <Link href="/quiz" className="btn-editorial-link" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500 }}>
                  <span>Take the Plant Quiz</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Subtle Heritage Proof Points */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, auto)',
                  gap: '2.5rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingTop: '1.5rem',
                  maxWidth: '480px',
                }}
              >
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontFamily: 'var(--font-rallomy)', fontWeight: 400, color: '#FFFFFF' }}>500+</strong>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.03em' }}>Curated Species</span>
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontFamily: 'var(--font-rallomy)', fontWeight: 400, color: '#FFFFFF' }}>100%</strong>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.03em' }}>Safe Transit Guarantee</span>
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '1.5rem', fontFamily: 'var(--font-rallomy)', fontWeight: 400, color: '#FFFFFF' }}>AI Care</strong>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', color: 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.03em' }}>24/7 Plant Doctor</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Organic Leaf-Masked Visual Composition with Video & Floating Levitation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
                scale: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
            >
              {/* Organic Leaf-Contoured Master Container */}
              <div
                className="organic-mask-leaf"
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '520px',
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
              </div>

              {/* Floating Overlapping Organic Specimen Tag */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                style={{
                  position: 'absolute',
                  bottom: '-15px',
                  left: '5%',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  color: 'var(--color-primary-dark)',
                  padding: '1rem 1.35rem',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-hover)',
                  border: '1px solid var(--color-border-light)',
                  maxWidth: '220px',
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

        {/* 🌿 Curved SVG Wave Divider 1 (Deep Green to Alabaster) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            lineHeight: 0,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '40px' }}
          >
            <path
              d="M0,40 C320,95 480,10 800,55 C1120,100 1320,25 1440,65 L1440,100 L0,100 Z"
              fill="var(--color-background)"
            />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          2. BESPOKE CLIENT SERVICES & BOTANICAL MASTERIES
          ========================================================================= */}
      <section className="section" style={{ position: 'relative', backgroundColor: 'var(--color-background)' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
            <div className="editorial-kicker editorial-kicker-terracotta" style={{ marginBottom: '0.5rem' }}>
              <Compass size={14} />
              <span>Bespoke Client Services</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-rallomy)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', fontWeight: 400 }}>
              End-to-End Botanical & Landscape Architecture
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '580px', margin: '0.5rem auto 0 auto', fontWeight: 300 }}>
              From 3D CAD architectural modeling to white-glove estate garden management, our senior horticulturists handle every detail.
            </p>
          </div>

          {/* 4 Client Services Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
            }}
          >
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="service-hover-card"
              style={{ minHeight: '380px' }}
            >
              {/* Hover Image Frame Reveal */}
              <div className="hover-bg-img">
                <Image
                  src="/assets/cardshover.png"
                  alt="3D Architectural CAD Landscape Design"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'fill' }}
                />
              </div>

              <div className="hover-content">
                <div>
                  <div
                    className="icon-badge"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-primary-subtle)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <Layers size={20} />
                  </div>
                  <h3 className="service-title" style={{ fontFamily: 'var(--font-rallomy)', fontSize: '1.18rem', color: 'var(--color-primary-dark)', marginBottom: '0.65rem', fontWeight: 500, lineHeight: 1.35 }}>
                    3D Architectural CAD Landscape Design
                  </h3>
                  <p className="service-desc" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, fontWeight: 300, marginBottom: '1.25rem' }}>
                    Photo-realistic 3D walkthroughs of canopy growth, lighting, pathways, and terrace garden designs before installation.
                  </p>
                </div>

                <div>
                  <Link href="/services" className="service-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <span>Inquire Service</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="service-hover-card"
              style={{ minHeight: '380px' }}
            >
              {/* Hover Image Frame Reveal */}
              <div className="hover-bg-img">
                <Image
                  src="/assets/cardshover.png"
                  alt="On-Site Micro-Climate & Soil Audit"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'fill' }}
                />
              </div>

              <div className="hover-content">
                <div>
                  <div
                    className="icon-badge"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-accent-light)',
                      color: 'var(--color-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <Compass size={20} />
                  </div>
                  <h3 className="service-title" style={{ fontFamily: 'var(--font-rallomy)', fontSize: '1.18rem', color: 'var(--color-primary-dark)', marginBottom: '0.65rem', fontWeight: 500, lineHeight: 1.35 }}>
                    On-Site Micro-Climate & Soil Audit
                  </h3>
                  <p className="service-desc" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, fontWeight: 300, marginBottom: '1.25rem' }}>
                    Light-meter trajectory mapping, structural weight assessments for rooftops, and soil pH & fertility analysis.
                  </p>
                </div>

                <div>
                  <Link href="/services" className="service-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <span>Inquire Service</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="service-hover-card"
              style={{ minHeight: '380px' }}
            >
              {/* Hover Image Frame Reveal */}
              <div className="hover-bg-img">
                <Image
                  src="/assets/cardshover.png"
                  alt="Mature Specimen Tree Crane Logistics"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'fill' }}
                />
              </div>

              <div className="hover-content">
                <div>
                  <div
                    className="icon-badge"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-accent-gold-soft)',
                      color: 'var(--color-accent-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <Trees size={20} />
                  </div>
                  <h3 className="service-title" style={{ fontFamily: 'var(--font-rallomy)', fontSize: '1.18rem', color: 'var(--color-primary-dark)', marginBottom: '0.65rem', fontWeight: 500, lineHeight: 1.35 }}>
                    Mature Specimen Tree Crane Logistics
                  </h3>
                  <p className="service-desc" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, fontWeight: 300, marginBottom: '1.25rem' }}>
                    Hand-selected 12-foot acclimatized palms and rare specimen foliage with certified crane lifts and installation.
                  </p>
                </div>

                <div>
                  <Link href="/services" className="service-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <span>Inquire Service</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="service-hover-card"
              style={{ minHeight: '380px' }}
            >
              {/* Hover Image Frame Reveal */}
              <div className="hover-bg-img">
                <Image
                  src="/assets/cardshover.png"
                  alt="White-Glove Estate Concierge Maintenance"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: 'fill' }}
                />
              </div>

              <div className="hover-content">
                <div>
                  <div
                    className="icon-badge"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--color-primary-subtle)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="service-title" style={{ fontFamily: 'var(--font-rallomy)', fontSize: '1.18rem', color: 'var(--color-primary-dark)', marginBottom: '0.65rem', fontWeight: 500, lineHeight: 1.35 }}>
                    White-Glove Estate Concierge Maintenance
                  </h3>
                  <p className="service-desc" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, fontWeight: 300, marginBottom: '1.25rem' }}>
                    Fortnightly botanist visits, microbial organic feeding, irrigation sensor calibration, and plant replacement coverage.
                  </p>
                </div>

                <div>
                  <Link href="/services" className="service-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <span>Inquire Service</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/services" className="btn btn-primary btn-lg" style={{ borderRadius: 'var(--radius-full)' }}>
              <span>View All Client Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. CATEGORIES — ASYMMETRIC FEATURED BOTANICAL DISCIPLINES
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface-soft)', position: 'relative' }}>
        
        {/* 🌿 Curved SVG Wave Divider 2 (Alabaster to Warm Oat) */}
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

        <div className="container" style={{ paddingTop: '1.5rem' }}>
          
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <div className="editorial-kicker" style={{ marginBottom: '0.5rem' }}>
                <TreeDeciduous size={14} color="var(--color-accent-gold)" />
                <span>Curated Disciplines</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)' }}>
                Explore by Botanical Living
              </h2>
            </div>
            <Link href="/products" className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
              <span>View Full Catalog</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Asymmetric Layout: Large Featured Arch Card (Flowers) + 3 Staggered Organic Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              alignItems: 'stretch',
            }}
          >
            {/* Featured Hero Discipline: Flowers & Blooming (Large Organic Arch) */}
            <Link
              href="/category/flowers"
              style={{
                gridColumn: 'span 1',
                textDecoration: 'none',
              }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className="organic-mask-arch"
                style={{
                  height: '100%',
                  minHeight: '440px',
                  position: 'relative',
                  backgroundColor: 'var(--color-surface)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '2.5rem 2rem',
                }}
              >
                {/* Authentic Luxury Blooming Orchid / Flowers Image */}
                <Image
                  src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1000&q=85"
                  alt="Flowers & Blooming Category"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="product-card-img"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(13, 40, 24, 0.85) 0%, rgba(13, 40, 24, 0.2) 60%, transparent 100%)',
                  }}
                />

                <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent-gold)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                    Featured Flora
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                    Flowers & Blooming Perennials
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#DCE4E0', lineHeight: 1.5, margin: 0 }}>
                    Exotic Phalaenopsis orchids, peace lilies, and fragrant indoor blossoms nurtured for extended bloom cycles.
                  </p>
                </div>
              </motion.div>
            </Link>

            {/* Discipline 2: Pots & Planters (Asymmetric Rounded Contour) */}
            <Link
              href="/category/pots"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className="organic-mask-leaf-2"
                style={{
                  height: '100%',
                  minHeight: '440px',
                  position: 'relative',
                  backgroundColor: 'var(--color-surface)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '2.5rem 2rem',
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85"
                  alt="Architectural Pots & Planters"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="product-card-img"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(13, 40, 24, 0.85) 0%, rgba(13, 40, 24, 0.2) 60%, transparent 100%)',
                  }}
                />

                <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent-gold)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                    Artisanal Stoneware
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                    Architectural Pots & Terracotta
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#DCE4E0', lineHeight: 1.5, margin: 0 }}>
                    Hand-thrown porous clay urns and UV-stabilized fiberstone statement pieces designed for root breathability.
                  </p>
                </div>
              </motion.div>
            </Link>

            {/* Discipline 3: Landscaping Masteries (Organic Leaf Mask) */}
            <Link
              href="/category/landscaping"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className="organic-mask-asymmetric"
                style={{
                  height: '100%',
                  minHeight: '440px',
                  position: 'relative',
                  backgroundColor: 'var(--color-surface)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '2.5rem 2rem',
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1000&q=85"
                  alt="Landscape Architecture & Specimen Trees"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="product-card-img"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(13, 40, 24, 0.85) 0%, rgba(13, 40, 24, 0.2) 60%, transparent 100%)',
                  }}
                />

                <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent-gold)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                    Estate Masteries
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                    Landscaping & Specimen Trees
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#DCE4E0', lineHeight: 1.5, margin: 0 }}>
                    Architectural 3D landscape design, mature date palms, and terrace sanctuary installations.
                  </p>
                </div>
              </motion.div>
            </Link>

          </div>
        </div>
      </section>

      {/* =========================================================================
          4. BESTSELLING BOTANICALS
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--color-background)' }}>
        <div className="container">
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="editorial-kicker" style={{ marginBottom: '0.5rem' }}>
                <Leaf size={14} color="var(--color-accent-gold)" />
                <span>Nursery Acclimatized</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)' }}>
                Bestselling Botanical Specimens
              </h2>
            </div>
            <Link href="/products" className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
              <span>View All 500+ Plants</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {isLoading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} style={{ height: '380px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)' }} />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '2rem',
              }}
            >
              {bestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* =========================================================================
          5. BESPOKE LANDSCAPING SHOWCASE
          ========================================================================= */}
      <section
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-surface-dark)',
          color: '#FFFFFF',
          paddingTop: 'clamp(5rem, 8vw, 8rem)',
          paddingBottom: 'clamp(5rem, 8vw, 8rem)',
          overflow: 'hidden',
        }}
      >
        {/* 🌿 Curved SVG Wave Divider 3 (Alabaster to Dark Slate) */}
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
            {/* Left: Asymmetric Sculpted Organic Frame with Video & Floating Levitation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
                scale: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{ position: 'relative', display: 'flex', justifyContent: 'center', width: '100%' }}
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
                    background: 'linear-gradient(to top, rgba(18, 26, 21, 0.5) 0%, transparent 60%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </motion.div>

            {/* Right: Copy & Consultation Action */}
            <div>
              <div className="editorial-kicker" style={{ marginBottom: '1rem' }}>
                <Compass size={14} color="var(--color-accent-gold)" />
                <span>Bespoke Architectural Landscaping</span>
              </div>

              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: '#FFFFFF', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                Transforming Outdoor Spaces into Living Works of Art.
              </h2>

              <p style={{ fontSize: '1.05rem', color: '#B5C4BC', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                From private terrace sanctuaries to grand villa estates, our senior landscape architects combine photo-realistic 3D rendering with mature specimen tree sourcing and micro-drip automated irrigation.
              </p>

              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <Link href="/services" className="btn btn-accent btn-lg">
                  Explore Landscaping Services
                </Link>
                <Link href="/gallery" className="btn-editorial-link">
                  <span>View Project Gallery</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. GUARANTEE & TRUST PILLARS (VIBRANT ANIMATED BOTANICAL BANNER BAR)
          ========================================================================= */}
      <section className="section-sm" style={{ backgroundColor: 'var(--color-background)', paddingTop: '1rem', paddingBottom: '4.5rem' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF8F2 60%, #F4EFE6 100%)',
              border: '1px solid rgba(27, 67, 50, 0.12)',
              borderRadius: '28px',
              padding: 'clamp(2.25rem, 4.5vw, 3.25rem) clamp(1.5rem, 3.5vw, 2.75rem)',
              boxShadow: '0 16px 40px -10px rgba(27, 67, 50, 0.08), 0 4px 12px rgba(0,0,0,0.02)',
              overflow: 'hidden',
            }}
          >
            {/* Top Multi-Color Gradient Accent Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #1B4332 0%, #2D6A4F 30%, #C86D51 60%, #D48B38 85%, #25D366 100%)',
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '2rem 1rem',
                alignItems: 'stretch',
              }}
            >
              {[
                {
                  icon: Sprout,
                  title: '90-Day Pre-Fertilized Soil',
                  desc: 'Organic bio-nutrient enriched bedding',
                  gradient: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)',
                  glowColor: 'rgba(27, 67, 50, 0.22)',
                },
                {
                  icon: ShieldCheck,
                  title: 'Guaranteed Healthy Arrival',
                  desc: 'Custom ventilated wooden crating',
                  gradient: 'linear-gradient(135deg, #C86D51 0%, #E07A5F 100%)',
                  glowColor: 'rgba(200, 109, 81, 0.25)',
                },
                {
                  icon: RotateCcw,
                  title: '14-Day Free Replacement',
                  desc: 'Zero-risk nursery acclimation promise',
                  gradient: 'linear-gradient(135deg, #D48B38 0%, #F4A261 100%)',
                  glowColor: 'rgba(212, 139, 56, 0.25)',
                },
                {
                  icon: MessageCircle,
                  title: '24/7 Expert Plant Support',
                  desc: 'Direct WhatsApp horticulturist guidance',
                  gradient: 'linear-gradient(135deg, #128C7E 0%, #25D366 100%)',
                  glowColor: 'rgba(37, 211, 102, 0.25)',
                },
              ].map((pillar, idx, arr) => {
                const Icon = pillar.icon;
                const isLast = idx === arr.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.12 }}
                    whileHover={{ y: -5 }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      padding: '0.75rem 1rem',
                      borderRight: !isLast ? '1px solid rgba(27, 67, 50, 0.08)' : 'none',
                      cursor: 'pointer',
                      borderRadius: '16px',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className={!isLast ? 'trust-divider-desktop' : ''}
                  >
                    {/* Vibrant Animated Circular Icon Badge */}
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'relative',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: pillar.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                        marginBottom: '1.15rem',
                        boxShadow: `0 8px 20px ${pillar.glowColor}`,
                        border: `2px solid #FFFFFF`,
                      }}
                    >
                      <Icon size={26} color="#FFFFFF" />
                    </motion.div>

                    {/* Title */}
                    <h4
                      style={{
                        fontFamily: 'var(--font-rallomy)',
                        fontSize: '1.15rem',
                        fontWeight: 500,
                        color: 'var(--color-primary-dark)',
                        marginBottom: '0.35rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {pillar.title}
                    </h4>

                    {/* Subtitle / Description */}
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.825rem',
                        fontWeight: 300,
                        color: 'var(--color-text-secondary)',
                        margin: 0,
                        lineHeight: 1.45,
                      }}
                    >
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
