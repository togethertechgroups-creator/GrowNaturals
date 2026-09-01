'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export interface PageHeroStat {
  val: string;
  label: string;
}

export interface PageHeroProps {
  title: string;
  titleHighlight?: string;
  subtitle: string;
  badge: string;
  badgeIcon?: React.ReactNode;
  bgImage?: string | StaticImageData;
  bgColor?: string;
  gradientOverlay?: string;
  accentColor?: string;
  objectFit?: 'cover' | 'contain' | 'fill';
  objectPosition?: string;
  stats?: PageHeroStat[];
  children?: React.ReactNode;
  minHeight?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  titleHighlight,
  subtitle,
  badge,
  badgeIcon,
  bgImage,
  bgColor = '#0D2818',
  gradientOverlay = 'linear-gradient(135deg, rgba(8, 28, 17, 0.94) 0%, rgba(12, 38, 24, 0.88) 55%, rgba(18, 52, 33, 0.92) 100%)',
  accentColor = '#F4A261',
  objectFit = 'cover',
  objectPosition = 'center',
  stats,
  children,
  minHeight = 'clamp(320px, 42vh, 400px)',
}) => {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: minHeight,
        color: '#FFFFFF',
        overflow: 'hidden',
        backgroundColor: bgColor,
        display: 'flex',
        alignItems: 'center',
        padding: '3rem 0',
      }}
    >
      {/* Background Image & Custom Page Gradient Overlay */}
      {bgImage && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Image
            src={bgImage}
            alt={title}
            fill
            priority
            style={{ objectFit, objectPosition }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: gradientOverlay,
            }}
          />
        </div>
      )}

      {!bgImage && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: gradientOverlay,
          }}
        />
      )}

      {/* Main Container */}
      <div className="container" style={{ position: 'relative', zIndex: 3, width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ maxWidth: '680px' }}
        >
          {/* Badge */}
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'rgba(8, 28, 17, 0.85)',
              backdropFilter: 'blur(12px)',
              border: `1.5px solid ${accentColor}`,
              color: accentColor,
              padding: '0.35rem 1rem',
              borderRadius: '999px',
              fontSize: '0.725rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '0.85rem',
              boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
            }}
          >
            {badgeIcon || <Sparkles size={13} color={accentColor} />}
            <span>{badge}</span>
          </span>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
              color: '#FFFFFF',
              marginBottom: '0.75rem',
              lineHeight: 1.1,
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              textShadow: '0 4px 20px rgba(0,0,0,0.7)',
            }}
          >
            {title}{' '}
            {titleHighlight && (
              <span style={{ color: accentColor, fontStyle: 'italic', fontWeight: 400 }}>
                {titleHighlight}
              </span>
            )}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#FFFFFF',
              maxWidth: '580px',
              margin: '0 0 1.35rem 0',
              textShadow: '0 2px 10px rgba(0,0,0,0.7)',
            }}
          >
            {subtitle}
          </p>

          {/* Custom Action Slot */}
          {children && <div style={{ marginBottom: '1.35rem' }}>{children}</div>}

          {/* Optional Stats Chips */}
          {stats && stats.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2.25rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                paddingTop: '0.85rem',
              }}
            >
              {stats.map((st, i) => (
                <div key={i}>
                  <strong
                    style={{
                      display: 'block',
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: accentColor,
                      fontFamily: "'Inter', sans-serif",
                      textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                    }}
                  >
                    {st.val}
                  </strong>
                  <span
                    style={{
                      fontSize: '0.725rem',
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
