'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type GradientVariant =
  | 'orange'
  | 'gray'
  | 'purple'
  | 'green'
  | 'emerald'
  | 'amber'
  | 'terracotta'
  | 'forest';

export interface GradientCardProps extends React.HTMLAttributes<HTMLDivElement> {
  badgeText: string;
  badgeColor: string; // Hex color string, e.g., "#FF5733" or "#2D6A4F"
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imageUrl: string;
  gradient?: GradientVariant;
  icon?: LucideIcon;
  accentColor?: string;
  disableRouting?: boolean;
}

const gradientStyles: Record<GradientVariant, { background: string; border: string; accent: string }> = {
  orange: {
    background: 'linear-gradient(135deg, #FFF5F2 0%, #FDE3DA 100%)',
    border: '#F8C8B8',
    accent: '#C86D51',
  },
  terracotta: {
    background: 'linear-gradient(135deg, #FDF0EC 0%, #F5D6CC 100%)',
    border: '#F0BAAB',
    accent: '#C86D51',
  },
  gray: {
    background: 'linear-gradient(135deg, #F8FAF9 0%, #E9EFEF 100%)',
    border: '#D8E2E0',
    accent: '#374151',
  },
  purple: {
    background: 'linear-gradient(135deg, #F8F5FF 0%, #ECE2FE 100%)',
    border: '#D8C5FC',
    accent: '#8B5CF6',
  },
  green: {
    background: 'linear-gradient(135deg, #F2FBF5 0%, #D8F3E2 100%)',
    border: '#B9E8CA',
    accent: '#1B4332',
  },
  emerald: {
    background: 'linear-gradient(135deg, #EEF8F3 0%, #D4ECE0 100%)',
    border: '#B3DDC7',
    accent: '#2D6A4F',
  },
  amber: {
    background: 'linear-gradient(135deg, #FAF5EA 0%, #F5E8CE 100%)',
    border: '#EAD5A9',
    accent: '#D48B38',
  },
  forest: {
    background: 'linear-gradient(135deg, #F0F6F3 0%, #DCE8E2 100%)',
    border: '#C5D8CD',
    accent: '#1E4D36',
  },
};

const cardAnimation: Variants = {
  rest: { scale: 1, y: 0, boxShadow: '0 8px 24px rgba(13, 40, 24, 0.05)' },
  hover: { scale: 1.03, y: -6, boxShadow: '0 20px 40px -10px rgba(13, 40, 24, 0.14)' },
};

const imageAnimation: Variants = {
  rest: { scale: 1, rotate: 0, opacity: 0.75 },
  hover: { scale: 1.12, rotate: 3, opacity: 0.95 },
};

const arrowAnimation: Variants = {
  rest: { x: 0 },
  hover: { x: 4 },
};

export const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  (
    {
      className,
      gradient = 'gray',
      badgeText,
      badgeColor,
      title,
      description,
      ctaText,
      ctaHref,
      imageUrl,
      icon: Icon,
      accentColor,
      disableRouting = false,
      style,
      ...props
    },
    ref
  ) => {
    const theme = gradientStyles[gradient] || gradientStyles.gray;
    const finalAccent = accentColor || theme.accent;
    const isLinkDisabled = disableRouting || ctaHref === '#' || !ctaHref;

    return (
      <motion.div
        ref={ref}
        initial="rest"
        whileHover="hover"
        animate="rest"
        variants={cardAnimation}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: '100%' }}
      >
        <div
          className={cn(
            'relative flex flex-col justify-between h-full w-full overflow-hidden rounded-2xl p-7 transition-all duration-300',
            className
          )}
          style={{
            background: theme.background,
            border: `1.5px solid ${theme.border}`,
            position: 'relative',
            borderRadius: '24px',
            padding: '2rem 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            overflow: 'hidden',
            boxSizing: 'border-box',
            ...style,
          }}
          {...props}
        >
          {/* Decorative background image with spring motion animation */}
          <div
            style={{
              position: 'absolute',
              right: '-15%',
              bottom: '-15%',
              width: '68%',
              height: '68%',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <motion.img
              src={imageUrl}
              alt={`${title} graphic`}
              variants={imageAnimation}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%',
                maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))',
              }}
            />
          </div>

          {/* Top Accent Stripe */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              backgroundColor: finalAccent,
            }}
          />

          {/* Card Main Content */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header Badge */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.78125rem',
                  fontWeight: 700,
                  color: '#181D1A',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                }}
              >
                <span
                  style={{
                    height: '8px',
                    width: '8px',
                    borderRadius: '50%',
                    backgroundColor: badgeColor,
                    display: 'inline-block',
                    boxShadow: `0 0 6px ${badgeColor}`,
                  }}
                />
                <span>{badgeText}</span>
              </div>

              {Icon && (
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)',
                    color: finalAccent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <Icon size={20} color={finalAccent} />
                </div>
              )}
            </div>

            {/* Title and Description */}
            <div style={{ flexGrow: 1, marginBottom: '1.5rem' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-mitshuka), var(--font-serif)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: '#0D2818',
                  lineHeight: 1.25,
                  marginBottom: '0.65rem',
                  letterSpacing: '-0.01em',
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  color: '#374151',
                  lineHeight: 1.6,
                  margin: 0,
                  fontWeight: 400,
                  maxWidth: '320px',
                }}
              >
                {description}
              </p>
            </div>

            {/* Call to Action Link */}
            <div>
              {isLinkDisabled ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.6rem 1.25rem',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(6px)',
                    color: finalAccent,
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    border: `1px solid ${theme.border}`,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                    cursor: 'default',
                  }}
                >
                  <span>{ctaText}</span>
                  <motion.span variants={arrowAnimation} transition={{ duration: 0.2 }}>
                    <ArrowRight size={14} color={finalAccent} />
                  </motion.span>
                </button>
              ) : (
                <Link
                  href={ctaHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.6rem 1.25rem',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(6px)',
                    color: finalAccent,
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    textDecoration: 'none',
                    border: `1px solid ${theme.border}`,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                  }}
                >
                  <span>{ctaText}</span>
                  <motion.span variants={arrowAnimation} transition={{ duration: 0.2 }}>
                    <ArrowRight size={14} color={finalAccent} />
                  </motion.span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);

GradientCard.displayName = 'GradientCard';
