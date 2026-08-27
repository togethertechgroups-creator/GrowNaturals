'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
import { GradientCard } from '@/components/ui/GradientCard';
import { ModelViewer3D } from '@/components/ui/ModelViewer3D';

// Safe Animation Variants — ensure elements are visible by default
const fadeInUp: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeInScale: Variants = {
  hidden: { opacity: 1, scale: 1, y: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 1, x: 0 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const INITIAL_BESTSELLERS: Product[] = [
  {
    id: 'prod-1',
    name: 'Fiddle Leaf Fig Tree (Ficus Lyrata)',
    slug: 'fiddle-leaf-fig-tree',
    description: 'An architectural botanical masterpiece featuring large, violin-shaped leathery leaves that bring statuesque presence to well-lit interiors.',
    shortDescription: 'Statuesque indoor statement tree with broad violin-shaped foliage.',
    sku: 'FLF-6FT-01',
    price: 3499,
    mrp: 4499,
    discount: 22,
    stock: 15,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Bright Indirect Light',
    wateringNeed: 'Weekly when top 2 inches dry',
    difficulty: 'Moderate Care',
    petFriendly: false,
    airPurifying: true,
    heightRange: '4 - 5 Feet',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    ]),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as any,
  {
    id: 'prod-2',
    name: 'Phalaenopsis Royal Orchid Cascade',
    slug: 'phalaenopsis-royal-orchid-cascade',
    description: 'Double-stemmed royal cascading white orchid adorned with delicate blush veins. Grown in moisture-retaining sphagnum moss.',
    shortDescription: 'Exquisite cascading white moth orchid in ceramic vessel.',
    sku: 'ORC-PHAL-02',
    price: 2899,
    mrp: 3599,
    discount: 19,
    stock: 12,
    status: 'ACTIVE',
    rating: 5.0,
    reviewCount: 36,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    lightRequirement: 'Filtered Indirect Light',
    wateringNeed: 'Fortnightly ice cube or misting',
    difficulty: 'Easy Care',
    petFriendly: true,
    airPurifying: false,
    heightRange: '20 - 24 Inches',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    ]),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as any,
  {
    id: 'prod-3',
    name: 'Monstera Deliciosa (Swiss Cheese Plant)',
    slug: 'monstera-deliciosa',
    description: 'Iconic split-leaf tropical philodendron with glossy, fenestrated foliage that purifies air and creates dramatic botanical silhouettes.',
    shortDescription: 'Lush tropical icon with fenestrated split foliage.',
    sku: 'MON-DEL-03',
    price: 1999,
    mrp: 2699,
    discount: 25,
    stock: 20,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 62,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Moderate to Bright Light',
    wateringNeed: 'Every 7-10 days',
    difficulty: 'Beginner Friendly',
    petFriendly: false,
    airPurifying: true,
    heightRange: '2.5 - 3.5 Feet',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=800&q=80',
    ]),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as any,
  {
    id: 'prod-4',
    name: 'Hand-Thrown Tuscan Terracotta Planter',
    slug: 'hand-thrown-tuscan-terracotta-planter',
    description: 'Artisanal porous Italian terracotta planter crafted from high-fired natural clay for optimal root breathing and organic aged patina.',
    shortDescription: 'Hand-thrown porous terracotta vessel with natural patina.',
    sku: 'POT-TERRA-04',
    price: 1599,
    mrp: 2199,
    discount: 27,
    stock: 25,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 29,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Indoor & Outdoor',
    wateringNeed: 'Pre-drilled drainage with matching saucer',
    difficulty: 'Weather Resistant',
    petFriendly: true,
    airPurifying: false,
    heightRange: '12" Dia × 14" H',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
    ]),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as any,
];

export default function HomePage() {
  const [bestsellers, setBestsellers] = useState<Product[]>(INITIAL_BESTSELLERS);
  const [isLoading, setIsLoading] = useState(false);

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

        if (prodData.success && prodData.products && prodData.products.length > 0) {
          setBestsellers(prodData.products.slice(0, 4));
        }
      } catch (err) {
        console.warn('Using default storefront bestsellers', err);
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
              initial="visible"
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
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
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
              fill="#0D2818"
              stroke="none"
            />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          2. EXPLORE OUR CATEGORIES (Circular Quick Nav Section)
          ========================================================================= */}
      <section
        id="quick-categories"
        style={{
          backgroundColor: '#0D2818',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #1B4332 0%, #0D2818 80%)',
          padding: '2.5rem 0 4rem 0',
          position: 'relative',
          zIndex: 3,
        }}
      >
        <div className="container">
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#F4A261',
                display: 'block',
                marginBottom: '0.35rem',
              }}
            >
              Curated Botanical Collections
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Our Categories
            </h2>
          </div>

          {/* Circular Category Quick-Nav Grid */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              gap: 'clamp(1rem, 2.2vw, 2rem)',
              overflowX: 'auto',
              paddingBottom: '1rem',
              paddingTop: '0.5rem',
              scrollbarWidth: 'none',
            }}
          >
            {[
              {
                id: 'plants',
                title: 'Indoor Plants',
                subtitle: 'Lush Foliage',
                icon: '🌿',
                bgGradient: 'linear-gradient(135deg, #EAF4EE 0%, #D4EADB 100%)',
                href: '/category/indoor-plants',
              },
              {
                id: 'flowers',
                title: 'Flowers & Flora',
                subtitle: 'Exotic Orchids',
                icon: '🌸',
                bgGradient: 'linear-gradient(135deg, #FDF0F0 0%, #F8ECE7 100%)',
                href: '/category/flowers',
              },
              {
                id: 'pots',
                title: 'Pots & Planters',
                subtitle: 'Architectural',
                icon: '🪴',
                bgGradient: 'linear-gradient(135deg, #FAF2E6 0%, #F4E4CE 100%)',
                href: '/category/pots',
              },
              {
                id: 'soils',
                title: 'Soils & Media',
                subtitle: 'Enriched Humus',
                icon: '🪨',
                bgGradient: 'linear-gradient(135deg, #F2EFE8 0%, #E3DFD5 100%)',
                href: '/category/soils',
              },
              {
                id: 'fertilizers',
                title: 'Fertilisers & Food',
                subtitle: 'Bio Elixirs',
                icon: '✨',
                bgGradient: 'linear-gradient(135deg, #FFFBEB 0%, #FEF08A 100%)',
                href: '/category/fertilizers',
              },
              {
                id: 'seeds',
                title: 'Seeds & Sprouting',
                subtitle: 'Rare Cultivars',
                icon: '🌱',
                bgGradient: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
                href: '/category/seeds',
              },
              {
                id: 'tools',
                title: 'Tools & Care',
                subtitle: 'Brass & Steel',
                icon: '✂️',
                bgGradient: 'linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 100%)',
                href: '/category/tools',
              },
              {
                id: 'doctor',
                title: 'AI Plant Doctor',
                subtitle: 'Health Diagnostic',
                icon: '🩺',
                bgGradient: 'linear-gradient(135deg, #DCFCE7 0%, #86EFAC 100%)',
                href: '#plant-doctor',
              },
              {
                id: 'landscaping',
                title: 'Landscape Design',
                subtitle: 'Bespoke Estates',
                icon: '🏡',
                bgGradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
                href: '/services',
              },
            ].map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textDecoration: 'none',
                  flexShrink: 0,
                  width: '105px',
                }}
              >
                {/* Circle Container */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.85rem',
                    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.28)',
                    border: '3px solid rgba(255, 255, 255, 0.9)',
                    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  {/* Inner Soft Gradient Circle with Icon */}
                  <div
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '50%',
                      background: cat.bgGradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.25rem',
                      boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    {cat.icon}
                  </div>
                </motion.div>

                {/* Category Labels */}
                <span
                  style={{
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    marginBottom: '3px',
                  }}
                >
                  {cat.title}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '0.725rem',
                    color: '#F4A261',
                    fontWeight: 400,
                    textAlign: 'center',
                    opacity: 0.9,
                  }}
                >
                  {cat.subtitle}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Wave Transition to Next Section */}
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
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '30px', transform: 'translateY(1px)' }}
          >
            <path
              d="M0,35 C360,75 720,15 1080,55 C1260,75 1380,25 1440,40 L1440,90 L0,90 Z"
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
            initial="visible"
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

          {/* 4 Client Services Gradient Cards */}
          <motion.div
            initial="visible"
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
                badgeText: '3D CAD Curation',
                badgeColor: '#2D6A4F',
                title: '3D Architectural CAD Landscape Design',
                description: 'Photo-realistic 3D walkthroughs of canopy growth, lighting, pathways, and terrace garden designs before installation.',
                ctaText: 'Inquire Service',
                ctaHref: '#',
                imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
                gradient: 'emerald' as const,
                icon: Layers,
              },
              {
                badgeText: 'Soil & Climate Audit',
                badgeColor: '#C86D51',
                title: 'On-Site Micro-Climate & Soil Audit',
                description: 'Light-meter trajectory mapping, structural weight assessments for rooftops, and soil pH & fertility analysis.',
                ctaText: 'Inquire Service',
                ctaHref: '#',
                imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80',
                gradient: 'terracotta' as const,
                icon: Compass,
              },
              {
                badgeText: 'Crane & Specimen Crate',
                badgeColor: '#D48B38',
                title: 'Mature Specimen Tree Crane Logistics',
                description: 'Hand-selected 12-foot acclimatized palms and rare specimen foliage with certified crane lifts and installation.',
                ctaText: 'Inquire Service',
                ctaHref: '#',
                imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
                gradient: 'amber' as const,
                icon: Trees,
              },
              {
                badgeText: 'Estate Concierge',
                badgeColor: '#1B4332',
                title: 'White-Glove Estate Concierge Maintenance',
                description: 'Fortnightly botanist visits, microbial organic feeding, irrigation sensor calibration, and plant replacement coverage.',
                ctaText: 'Inquire Service',
                ctaHref: '#',
                imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
                gradient: 'green' as const,
                icon: ShieldCheck,
              },
            ].map((card, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <GradientCard
                  badgeText={card.badgeText}
                  badgeColor={card.badgeColor}
                  title={card.title}
                  description={card.description}
                  ctaText={card.ctaText}
                  ctaHref={card.ctaHref}
                  imageUrl={card.imageUrl}
                  gradient={card.gradient}
                  icon={card.icon}
                  disableRouting={true}
                />
              </motion.div>
            ))}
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
            initial="visible"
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

          {/* Interactive 3D Botanical Specimen Grid */}
          <motion.div
            initial="visible"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'stretch',
            }}
          >
            {/* 3D Model 1: Blush Serenity Floral Bouquet (Compressed) */}
            <motion.div variants={fadeInUp}>
              <ModelViewer3D
                src="/assets/3d/blush_serenity_compressed.glb"
                alt="Blush Serenity Floral Bouquet 3D Model"
                badge="Flowers & Flora"
                subtitle="Botanical Masterpiece"
                title="Blush Serenity Floral Bouquet"
                href="#"
                accentColor="#C86D51"
                bgGradient="linear-gradient(135deg, #FFF1EE 0%, #FAD9CE 50%, #F0B2A0 100%)"
                glowColor="rgba(200, 109, 81, 0.45)"
                disableRouting={true}
              />
            </motion.div>

            {/* 3D Model 2: Scarlet Flamingo Anthurium (Compressed) */}
            <motion.div variants={fadeInUp}>
              <ModelViewer3D
                src="/assets/3d/scarlet_anthurium_compressed.glb"
                alt="Scarlet Flamingo Anthurium 3D Model"
                badge="Exotic Specimen"
                subtitle="Tropical Bloom"
                title="Scarlet Flamingo Anthurium"
                href="#"
                accentColor="#1B4332"
                bgGradient="linear-gradient(135deg, #EFF8F3 0%, #CDECDA 50%, #9BD5B3 100%)"
                glowColor="rgba(27, 67, 50, 0.45)"
                disableRouting={true}
              />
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
            initial="visible"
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
              initial="visible"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {bestsellers.map((product) => (
                <motion.div key={product.id} variants={fadeInUp}>
                  <ProductCard product={product} disableRouting={true} />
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
              initial="visible"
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
              initial="visible"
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
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="btn btn-accent btn-lg"
                    style={{ backgroundColor: '#C86D51', border: 'none', boxShadow: '0 8px 24px rgba(200, 109, 81, 0.35)', cursor: 'default' }}
                  >
                    Explore Landscaping Services
                  </button>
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
            initial="visible"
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
