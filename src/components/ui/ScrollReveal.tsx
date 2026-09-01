'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, Variants } from 'framer-motion';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-in'
  | 'scale-up'
  | 'slide-left'
  | 'slide-right'
  | 'blur-in';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const variantsMap: Record<ScrollRevealVariant, Variants> = {
  'fade-up': {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-down': {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-in': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  'scale-up': {
    hidden: { opacity: 0, scale: 0.94, y: 16 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  'slide-left': {
    hidden: { opacity: 0, x: 36 },
    visible: { opacity: 1, x: 0 },
  },
  'slide-right': {
    hidden: { opacity: 0, x: -36 },
    visible: { opacity: 1, x: 0 },
  },
  'blur-in': {
    hidden: { opacity: 0, filter: 'blur(8px)', y: 20 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
};

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.65,
  threshold = 0.01,
  once = true,
  className = '',
  style = {},
}: ScrollRevealProps) {
  const selectedVariant = variantsMap[variant] || variantsMap['fade-up'];
  const ref = useRef<HTMLDivElement>(null);
  const [animState, setAnimState] = useState<'hidden' | 'visible'>('hidden');

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout>;

    const show = () => {
      setAnimState('visible');
      if (observer && ref.current) observer.unobserve(ref.current);
      clearTimeout(fallbackTimer);
    };

    // If already in viewport on mount, show quickly
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        fallbackTimer = setTimeout(show, delay * 1000);
        return () => clearTimeout(fallbackTimer);
      }
    }

    // Observe for scroll-triggered reveal
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show();
        });
      },
      { threshold, rootMargin: '0px 0px -20px 0px' }
    );

    if (ref.current) observer.observe(ref.current);

    // Safety fallback: always reveal after 1.5s (fixes ngrok/proxy where IO doesn't fire)
    fallbackTimer = setTimeout(show, 1500);

    return () => {
      if (observer && ref.current) observer.unobserve(ref.current);
      clearTimeout(fallbackTimer);
    };
  }, [delay, threshold]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={animState}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      variants={selectedVariant}
      className={`will-change-transform ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* Staggered Scroll Reveal Container for Grids and Flex Lists */
interface ScrollRevealGroupProps {
  children: React.ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
  style?: React.CSSProperties;
  once?: boolean;
}

export function ScrollRevealGroup({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.04,
  className = '',
  style = {},
  once = true,
}: ScrollRevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [animState, setAnimState] = useState<'hidden' | 'visible'>('hidden');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout>;

    const show = () => {
      setAnimState('visible');
      if (observer && ref.current) observer.unobserve(ref.current);
      clearTimeout(fallbackTimer);
    };

    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        show();
        return;
      }
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show();
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    );

    if (ref.current) observer.observe(ref.current);

    // Safety fallback: always reveal after 1.5s
    fallbackTimer = setTimeout(show, 1500);

    return () => {
      if (observer && ref.current) observer.unobserve(ref.current);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={animState}
      variants={containerVariants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* Item within a ScrollRevealGroup */
interface ScrollRevealItemProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function ScrollRevealItem({
  children,
  variant = 'fade-up',
  duration = 0.6,
  className = '',
  style = {},
}: ScrollRevealItemProps) {
  const itemVariant = variantsMap[variant] || variantsMap['fade-up'];

  return (
    <motion.div
      variants={{
        hidden: itemVariant.hidden,
        visible: {
          ...itemVariant.visible,
          transition: {
            duration,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
      className={`will-change-transform ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}
