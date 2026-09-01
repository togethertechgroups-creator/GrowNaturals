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
    const resolvedHref = !ctaHref || ctaHref === '#' ? '/services' : ctaHref;
    const isLinkDisabled = disableRouting;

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
            'relative flex flex-col justify-between h-full w-full overflow-hidden rounded-2xl transition-all duration-300',
            className
          )}
          style={{
            background: '#FFFFFF',
            border: `1px solid ${theme.border}`,
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            boxSizing: 'border-box',
            boxShadow: '0 6px 20px rgba(13, 40, 24, 0.05)',
            ...style,
          }}
          {...props}
        >
          {/* Top Accent Line */}
          <div
            style={{
              height: '4px',
              backgroundColor: finalAccent,
              width: '100%',
            }}
          />

          {/* Top Image Banner */}
          <div
            style={{
              width: '100%',
              height: '160px',
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: theme.background,
            }}
          >
            <motion.img
              src={imageUrl}
              alt={title}
              variants={imageAnimation}
              transition={{ duration: 0.4 }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />

            {/* Overlay Badge & Icon */}
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                right: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#181D1A',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                }}
              >
                <span
                  style={{
                    height: '7px',
                    width: '7px',
                    borderRadius: '50%',
                    backgroundColor: badgeColor,
                    display: 'inline-block',
                  }}
                />
                <span>{badgeText}</span>
              </div>

              {Icon && (
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    color: finalAccent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <Icon size={18} color={finalAccent} />
                </div>
              )}
            </div>
          </div>

          {/* Card Main Body Content */}
          <div
            style={{
              padding: '1.4rem 1.35rem 1.35rem 1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "'Outfit', var(--font-outfit), var(--font-sans), sans-serif",
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#0D2818',
                  lineHeight: 1.3,
                  marginBottom: '0.5rem',
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.85rem',
                  color: '#555555',
                  lineHeight: 1.55,
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                {description}
              </p>
            </div>

            {/* Call to Action Link */}
            <div style={{ marginTop: '1.25rem' }}>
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
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    backgroundColor: '#EAF4EE',
                    color: finalAccent,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    border: '1px solid #D2E7DA',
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
                  href={resolvedHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    backgroundColor: '#EAF4EE',
                    color: finalAccent,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    textDecoration: 'none',
                    border: '1px solid #D2E7DA',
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
