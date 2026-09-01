'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  Sun,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import heroJpeg from '@/assets/hero.jpeg';

interface HeroSliderProps {
  scrollToSection: (e: React.MouseEvent, selector: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ scrollToSection }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slidesCount = 3;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesCount);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slidesCount - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesCount);
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(440px, 60vh, 520px)',
        color: '#FFFFFF',
        overflow: 'hidden',
        backgroundColor:
          currentSlide === 0
            ? '#2D5A43'
            : currentSlide === 1
            ? '#1E4A38'
            : '#0A2522',
        transition: 'background 800ms ease',
      }}
    >
      {/* 1. REAL BACKGROUND IMAGES FOR ALL 3 SLIDES */}
      <AnimatePresence mode="wait">
        {/* SLIDE 01: SAGE GREEN EARTH & LEAF CANOPY IMAGE */}
        {currentSlide === 0 && (
          <motion.div
            key="bg-slide-0"
            initial={{ opacity: 0.8, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            <Image
              src={heroJpeg}
              alt="Green Earth & Botanical Canopy"
              fill
              priority
              unoptimized
              style={{ objectFit: 'cover', objectPosition: 'right center' }}
            />
            {/* Left Vignette Overlay for Left-Aligned Text */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(5, 20, 12, 0.78) 0%, rgba(5, 20, 12, 0.38) 45%, transparent 80%)',
              }}
            />
          </motion.div>
        )}

        {/* SLIDE 02: TROPICAL SUNBURST & CANOPY MIST IMAGE (Center Aligned Slide) */}
        {currentSlide === 1 && (
          <motion.div
            key="bg-slide-1"
            initial={{ opacity: 0.8, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            <Image
              src="/assets/hero/hero_canopy.jpg"
              alt="Misty Tropical Garden Canopy"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            {/* Soft Radial Center Overlay for Centered Text */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(5, 20, 12, 0.68) 0%, rgba(5, 20, 12, 0.35) 65%, transparent 100%)',
              }}
            />
          </motion.div>
        )}

        {/* SLIDE 03: MIDNIGHT TEAL & 3D GOLD LEAVES IMAGE */}
        {currentSlide === 2 && (
          <motion.div
            key="bg-slide-2"
            initial={{ opacity: 0.8, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            <Image
              src="/assets/hero/hero_teal_gold.jpg"
              alt="Midnight Teal & Gold Leaf Sculptures"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            {/* Left Vignette Overlay for Left-Aligned Text */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(5, 20, 12, 0.78) 0%, rgba(5, 20, 12, 0.38) 45%, transparent 80%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MATCHING GLASS CHEVRON NAVIGATION BUTTONS */}
      <button
        onClick={handlePrev}
        className="mobile-hide-chevron"
        aria-label="Previous Slide"
        style={{
          position: 'absolute',
          left: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          backgroundColor: 'rgba(8, 28, 17, 0.75)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
          transition: 'all 200ms ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#F4A261';
          e.currentTarget.style.color = '#0D2818';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(8, 28, 17, 0.75)';
          e.currentTarget.style.color = '#FFFFFF';
        }}
      >
        <ChevronLeft size={18} />
      </button>

      <button
        onClick={handleNext}
        className="mobile-hide-chevron"
        aria-label="Next Slide"
        style={{
          position: 'absolute',
          right: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          backgroundColor: 'rgba(8, 28, 17, 0.75)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
          transition: 'all 200ms ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#F4A261';
          e.currentTarget.style.color = '#0D2818';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(8, 28, 17, 0.75)';
          e.currentTarget.style.color = '#FFFFFF';
        }}
      >
        <ChevronRight size={18} />
      </button>

      {/* 3. MAIN CONTAINER */}
      <div className="container" style={{ position: 'relative', height: '100%', zIndex: 3, display: 'flex', alignItems: 'center' }}>
        <AnimatePresence mode="wait">
          {/* =========================================================================
              SLIDE 01: SAGE EARTH CANOPY (LEFT ALIGNED)
              ========================================================================= */}
          {currentSlide === 0 && (
            <motion.div
              key="slide-earth"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{
                width: '100%',
                maxWidth: '620px',
                textAlign: 'left',
              }}
            >
              {/* Top Pill Badge */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(13, 40, 24, 0.85)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(134, 239, 172, 0.5)',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#86EFAC',
                  marginBottom: '0.85rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                }}
              >
                <Globe size={13} color="#86EFAC" />
                <span>SUSTAINABLE BOTANICAL SANCTUARY</span>
              </span>

              <h1
                style={{
                  fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                  color: '#FFFFFF',
                  marginBottom: '0.75rem',
                  maxWidth: '560px',
                  lineHeight: 1.1,
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.3rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  textShadow: '0 4px 20px rgba(0,0,0,0.6)',
                }}
              >
                Nurture The Planet,{' '}
                <span style={{ color: '#86EFAC', fontStyle: 'italic', fontWeight: 400 }}>
                  Nurture Your Home.
                </span>
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: 'rgba(255, 255, 255, 0.95)',
                  maxWidth: '500px',
                  marginBottom: '1.6rem',
                  textShadow: '0 2px 10px rgba(0,0,0,0.6)',
                }}
              >
                Hand-nurtured botanical species cultivated with 100% organic potting medium, zero chemical waste, and white-glove nursery delivery.
              </p>

              {/* Left Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/products"
                  style={{
                    borderRadius: '999px',
                    padding: '0.75rem 2rem',
                    backgroundColor: '#15803D',
                    color: '#FFFFFF',
                    border: 'none',
                    boxShadow: '0 10px 28px rgba(21, 128, 61, 0.45)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Explore Organic Botanicals</span>
                  <ArrowRight size={15} />
                </Link>

                <a
                  href="#quick-categories"
                  onClick={(e) => scrollToSection(e, '#quick-categories')}
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    borderBottom: '2px solid #86EFAC',
                    paddingBottom: '2px',
                    textShadow: '0 2px 8px rgba(0,0,0,0.6)',
                  }}
                >
                  <span>View All Categories</span>
                </a>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              SLIDE 02: TROPICAL SUNBURST CANOPY (CENTER ALIGNED ONLY)
              ========================================================================= */}
          {currentSlide === 1 && (
            <motion.div
              key="slide-sunburst"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{
                width: '100%',
                maxWidth: '720px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                margin: '0 auto',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(13, 40, 24, 0.85)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(244, 162, 97, 0.6)',
                  padding: '0.35rem 1rem',
                  borderRadius: '999px',
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F4A261',
                  marginBottom: '1rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                }}
              >
                <Sun size={13} color="#F4A261" />
                <span>FRESH TROPICAL CANOPY & EXOTIC FLORA</span>
              </span>

              <h1
                style={{
                  fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                  color: '#FFFFFF',
                  marginBottom: '0.75rem',
                  maxWidth: '680px',
                  lineHeight: 1.1,
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  textShadow: '0 4px 20px rgba(0,0,0,0.65)',
                }}
              >
                Breathe Pure Botanical Luxury,{' '}
                <span style={{ color: '#F4A261', fontStyle: 'italic', fontWeight: 400 }}>
                  Acclimatized Daily.
                </span>
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: 'rgba(255, 255, 255, 0.95)',
                  maxWidth: '560px',
                  marginBottom: '1.75rem',
                  textShadow: '0 2px 10px rgba(0,0,0,0.65)',
                }}
              >
                Architectural indoor trees and blooming orchids conditioned for 48 hours to ensure zero transit shock in your sanctuary.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/category/flowers"
                  style={{
                    borderRadius: '999px',
                    padding: '0.75rem 2rem',
                    backgroundColor: '#C86D51',
                    color: '#FFFFFF',
                    border: 'none',
                    boxShadow: '0 10px 28px rgba(200, 109, 81, 0.5)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Shop Blooming Flora</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/quiz"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    borderBottom: '2px solid #F4A261',
                    paddingBottom: '2px',
                    textShadow: '0 2px 8px rgba(0,0,0,0.65)',
                  }}
                >
                  <span>Take Plant Matchmaker Quiz</span>
                </Link>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              SLIDE 03: MIDNIGHT TEAL & GOLD LEAVES (LEFT ALIGNED)
              ========================================================================= */}
          {currentSlide === 2 && (
            <motion.div
              key="slide-gold"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{
                width: '100%',
                maxWidth: '620px',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(10, 37, 34, 0.9)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(244, 162, 97, 0.6)',
                  padding: '0.35rem 0.95rem',
                  borderRadius: '999px',
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F4A261',
                  marginBottom: '0.85rem',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                }}
              >
                <Crown size={13} color="#F4A261" />
                <span>ITALIAN CLAY & BESPOKE PLANTERS</span>
              </span>

              <h1
                style={{
                  fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                  color: '#FFFFFF',
                  marginBottom: '0.75rem',
                  maxWidth: '560px',
                  lineHeight: 1.1,
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.3rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  textShadow: '0 4px 20px rgba(0,0,0,0.6)',
                }}
              >
                Sculpted Gold & Clay,{' '}
                <span style={{ color: '#F4A261', fontStyle: 'italic', fontWeight: 400 }}>
                  Bespoke Sanctuary.
                </span>
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: 'rgba(255, 255, 255, 0.95)',
                  maxWidth: '500px',
                  marginBottom: '1.6rem',
                  textShadow: '0 2px 10px rgba(0,0,0,0.6)',
                }}
              >
                Hand-thrown porous terracotta, gold-embossed ceramic planters, and estate landscape design services.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/category/pots"
                  style={{
                    borderRadius: '999px',
                    padding: '0.75rem 2rem',
                    backgroundColor: '#D97706',
                    color: '#FFFFFF',
                    border: 'none',
                    boxShadow: '0 10px 28px rgba(217, 119, 6, 0.45)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Explore Planter Studio</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/services"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    borderBottom: '2px solid #F4A261',
                    paddingBottom: '2px',
                    textShadow: '0 2px 8px rgba(0,0,0,0.6)',
                  }}
                >
                  <span>Book Landscape Consultation</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slide Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          gap: '8px',
        }}
      >
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              width: currentSlide === idx ? '28px' : '8px',
              height: '8px',
              borderRadius: '999px',
              backgroundColor: currentSlide === idx ? '#F4A261' : 'rgba(255, 255, 255, 0.4)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 300ms ease',
            }}
          />
        ))}
      </div>
    </section>
  );
};
