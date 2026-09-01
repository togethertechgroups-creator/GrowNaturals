'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform, Variants } from 'framer-motion';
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
  ChevronLeft,
  ChevronRight,
  Zap,
  Star,
  Check,
  X,
  Minus,
  Crown,
} from 'lucide-react';
import acaiFruitImg from '@/assets/category/8 Steps to Grow Açaí Fruits_ Thrive in Your Own Tropical Garden.jpg';
import indoorPlantsImg from '@/assets/category/56 Indoor Garden Ideas for Small Apartments.jpg';
import waterLiliesImg from '@/assets/category/Photo of Water Lilies.jpg';
import potsPlantersImg from '@/assets/category/15 Creative DIY Room Decor Craft Ideas - NapplesMedia.jpg';
import soilsMediaImg from '@/assets/category/Unlock the Secrets of Worm Composting_ Tips for a Greener Garden! - Gardening Dream.jpg';
import toolsCareImg from '@/assets/category/tools for effortless gardening.jpg';
import landscapingImg from '@/assets/category/Front yard landscaping ideas.jpg';
import plantDoctorImg from '@/assets/category/download (3).jpg';
import seedsSproutingImg from '@/assets/category/download (2).jpg';
import offer799Img from '@/assets/offers/offer799.png';
import offer999Img from '@/assets/offers/offer999.png';
import offer1199Img from '@/assets/offers/offer1199.png';
import peaceLilyImg from '@/assets/offers/peace_lily.png';
import jadePlantImg from '@/assets/offers/jade_plant.png';
import goldenMoneyImg from '@/assets/offers/golden_money.png';
import snakePlantImg from '@/assets/offers/snake_plant.png';
import spaceLivingRoomImg from '@/assets/spaces/living_room.png';
import spaceBedroomImg from '@/assets/spaces/bedroom.png';
import spaceBalconyImg from '@/assets/spaces/balcony.png';
import spaceOfficeImg from '@/assets/spaces/office.png';
import plantBySizeImg from '@/assets/plantbysize.png';
import farmCultivationImg from '@/assets/farm/cultivation.png';
import farmAcclimatizationImg from '@/assets/farm/acclimatization.png';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ui/ProductCard';
import { ScrollReplayVideo } from '@/components/ui/ScrollReplayVideo';
import { GradientCard } from '@/components/ui/GradientCard';
import { ModelViewer3D } from '@/components/ui/ModelViewer3D';
import { CategoryFilteredProducts } from '@/components/ui/CategoryFilteredProducts';
import { HeroSlider } from '@/components/home/HeroSlider';
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from '@/components/ui/ScrollReveal';
import { SmoothImage } from '@/components/ui/SmoothImage';

// Smooth Scroll Entrance Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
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
  const router = useRouter();
  const [bestsellers, setBestsellers] = useState<Product[]>(INITIAL_BESTSELLERS);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isCategoryProductsVisible, setIsCategoryProductsVisible] = useState(false);
  const [selectedPlantSize, setSelectedPlantSize] = useState<'S' | 'M' | 'L' | 'XL'>('S');
  const [landscapingSlide, setLandscapingSlide] = useState(0);

  // Auto-scroll Landscaping Carousel every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setLandscapingSlide((prev) => (prev === 2 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Category Scroll & Drag Handling
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [isCatDragging, setIsCatDragging] = useState(false);
  const [catStartX, setCatStartX] = useState(0);
  const [catScrollLeft, setCatScrollLeft] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Beginner-friendly scroll ref
  const beginnerScrollRef = useRef<HTMLDivElement>(null);
  const scrollBeginner = (direction: 'left' | 'right') => {
    if (beginnerScrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      beginnerScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // New Arrivals scroll ref
  const newArrivalsScrollRef = useRef<HTMLDivElement>(null);
  const scrollNewArrivals = (direction: 'left' | 'right') => {
    if (newArrivalsScrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      newArrivalsScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Testimonials scroll ref
  const testimonialScrollRef = useRef<HTMLDivElement>(null);
  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (testimonialScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      testimonialScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCatMouseDown = (e: React.MouseEvent) => {
    if (!categoryScrollRef.current) return;
    setIsCatDragging(true);
    setHasDragged(false);
    setCatStartX(e.pageX - categoryScrollRef.current.offsetLeft);
    setCatScrollLeft(categoryScrollRef.current.scrollLeft);
  };

  const handleCatMouseLeave = () => {
    setIsCatDragging(false);
  };

  const handleCatMouseUp = () => {
    setIsCatDragging(false);
  };

  const handleCatMouseMove = (e: React.MouseEvent) => {
    if (!isCatDragging || !categoryScrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - categoryScrollRef.current.offsetLeft;
    const walk = (x - catStartX) * 1.8;
    if (Math.abs(walk) > 5) {
      setHasDragged(true);
    }
    categoryScrollRef.current.scrollLeft = catScrollLeft - walk;
  };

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

  // Category Selection Event Listener (Header click or URL params)
  useEffect(() => {
    const handleSelectCategory = (e: any) => {
      const { categorySlug } = e.detail || {};
      if (categorySlug) {
        setActiveCategory(categorySlug);
        setIsCategoryProductsVisible(true);
        setTimeout(() => {
          const el = document.getElementById('category-products-section');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    };

    window.addEventListener('gn_select_category', handleSelectCategory);

    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const catParam = urlParams.get('category');
      const hash = window.location.hash;
      if (catParam || hash === '#category-products-section' || hash === '#bestsellers' || hash === '#catalog') {
        if (catParam) setActiveCategory(catParam);
        setIsCategoryProductsVisible(true);
      }
    }

    return () => {
      window.removeEventListener('gn_select_category', handleSelectCategory);
    };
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
          1. MULTI-SLIDE SCROLLING HERO CAROUSEL (VIDEO + SALES + PRODUCTS)
          ========================================================================= */}
      <HeroSlider scrollToSection={scrollToSection} />

      {/* =========================================================================
          2. EXPLORE OUR CATEGORIES (Circular Quick Nav Section)
          ========================================================================= */}
      <section
        id="quick-categories"
        style={{
          backgroundColor: '#0D2818',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #1B4332 0%, #0D2818 80%)',
          padding: '3.5rem 0 4.5rem 0',
          marginTop: '3.5rem',
          position: 'relative',
          zIndex: 3,
        }}
      >
        <div className="container">
          {/* Section Header */}
          <ScrollReveal variant="fade-up">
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
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginTop: '0.4rem',
                  marginBottom: 0,
                }}
              >
                Scroll or drag to discover all 10 curated categories
              </p>
            </div>
          </ScrollReveal>

          {/* Category Carousel Wrapper with Navigation Arrows */}
          <div style={{ position: 'relative', width: '100%' }}>
            {/* Left Scroll Arrow */}
            <button
              onClick={() => scrollCategories('left')}
              className="mobile-hide-chevron"
              aria-label="Scroll Categories Left"
              style={{
                position: 'absolute',
                left: '2px',
                top: '40%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(13, 40, 24, 0.88)',
                backdropFilter: 'blur(8px)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F4A261';
                e.currentTarget.style.color = '#0D2818';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(13, 40, 24, 0.88)';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <ChevronLeft size={24} />
            </button>

            {/* Circular Category Quick-Nav Grid */}
            <div
              ref={categoryScrollRef}
              className="categories-scroll-container"
              onMouseDown={handleCatMouseDown}
              onMouseLeave={handleCatMouseLeave}
              onMouseUp={handleCatMouseUp}
              onMouseMove={handleCatMouseMove}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                gap: 'clamp(1.5rem, 3.2vw, 2.5rem)',
                overflowX: 'auto',
                padding: '0.75rem 2.5rem 1.75rem 2.5rem',
                maxWidth: '100%',
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                cursor: isCatDragging ? 'grabbing' : 'grab',
                userSelect: 'none',
              }}
            >
              {[
                {
                  id: 'all',
                  title: 'All Products',
                  subtitle: 'Full Catalog',
                  icon: '✨',
                  bgGradient: 'linear-gradient(135deg, #FFFFFF 0%, #E8F5E9 100%)',
                },
                {
                  id: 'seeds',
                  title: 'Seeds & Sprouting',
                  subtitle: 'Rare Cultivars',
                  icon: '🌱',
                  image: seedsSproutingImg,
                  bgGradient: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
                },
                {
                  id: 'plants',
                  title: 'Indoor Plants',
                  subtitle: 'Lush Foliage',
                  icon: '🌿',
                  image: indoorPlantsImg,
                  bgGradient: 'linear-gradient(135deg, #EAF4EE 0%, #D4EADB 100%)',
                },
                {
                  id: 'flowers',
                  title: 'Flowers & Flora',
                  subtitle: 'Exotic Orchids',
                  icon: '🌸',
                  image: waterLiliesImg,
                  bgGradient: 'linear-gradient(135deg, #FDF0F0 0%, #F8ECE7 100%)',
                },
                {
                  id: 'pots',
                  title: 'Pots & Planters',
                  subtitle: 'Architectural',
                  icon: '🪴',
                  image: potsPlantersImg,
                  bgGradient: 'linear-gradient(135deg, #FAF2E6 0%, #F4E4CE 100%)',
                },
                {
                  id: 'soils',
                  title: 'Soils & Media',
                  subtitle: 'Enriched Humus',
                  icon: '🪨',
                  image: soilsMediaImg,
                  bgGradient: 'linear-gradient(135deg, #F2EFE8 0%, #E3DFD5 100%)',
                },
                {
                  id: 'fertilizers',
                  title: 'Fertilisers & Food',
                  subtitle: 'Bio Elixirs',
                  icon: '✨',
                  image: acaiFruitImg,
                  bgGradient: 'linear-gradient(135deg, #FFFBEB 0%, #FEF08A 100%)',
                },
                {
                  id: 'tools',
                  title: 'Tools & Care',
                  subtitle: 'Brass & Steel',
                  icon: '✂️',
                  image: toolsCareImg,
                  bgGradient: 'linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 100%)',
                },
                {
                  id: 'doctor',
                  title: 'AI Plant Doctor',
                  subtitle: 'Health Diagnostic',
                  icon: '🩺',
                  image: plantDoctorImg,
                  bgGradient: 'linear-gradient(135deg, #DCFCE7 0%, #86EFAC 100%)',
                },
                {
                  id: 'landscaping',
                  title: 'Landscape Design',
                  subtitle: 'Bespoke Estates',
                  icon: '🏡',
                  image: landscapingImg,
                  bgGradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
                },
              ].map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      if (!hasDragged) {
                        router.push(`/products?category=${cat.id}`);
                      }
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                      width: 'clamp(145px, 14vw, 175px)',
                    }}
                  >
                    {/* Circle Container */}
                    <motion.div
                      whileHover={{ y: -8, scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: 'clamp(135px, 13vw, 160px)',
                        height: 'clamp(135px, 13vw, 160px)',
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '0.95rem',
                        boxShadow: isActive
                          ? '0 0 32px rgba(0, 230, 118, 0.75), 0 12px 32px rgba(0, 0, 0, 0.35)'
                          : '0 12px 32px rgba(0, 0, 0, 0.32)',
                        border: isActive ? '4.5px solid #00E676' : '3.5px solid rgba(255, 255, 255, 0.92)',
                        transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {cat.image ? (
                        <Image
                          src={cat.image}
                          alt={cat.title}
                          fill
                          sizes="180px"
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            background: cat.bgGradient,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3.75rem',
                            boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.08)',
                          }}
                        >
                          {cat.icon}
                        </div>
                      )}
                    </motion.div>

                    {/* Category Labels */}
                    <span
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: '1rem',
                        fontWeight: isActive ? 700 : 600,
                        color: isActive ? '#00E676' : '#FFFFFF',
                        textAlign: 'center',
                        lineHeight: 1.25,
                        marginBottom: '4px',
                      }}
                    >
                      {cat.title}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: '0.825rem',
                        color: '#F4A261',
                        fontWeight: 500,
                        textAlign: 'center',
                        opacity: 0.95,
                      }}
                    >
                      {cat.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right Scroll Arrow */}
            <button
              onClick={() => scrollCategories('right')}
              className="mobile-hide-chevron"
              aria-label="Scroll Categories Right"
              style={{
                position: 'absolute',
                right: '2px',
                top: '40%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(13, 40, 24, 0.88)',
                backdropFilter: 'blur(8px)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F4A261';
                e.currentTarget.style.color = '#0D2818';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(13, 40, 24, 0.88)';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <ChevronRight size={24} />
            </button>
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
              fill="#FAF7F2"
              stroke="none"
            />
          </svg>
        </div>
      </section>



      {/* =========================================================================
          OFFERS FOR YOU SECTION (Matching Screenshot with Custom Generated Banners)
          ========================================================================= */}
      <section
        id="offers-for-you"
        style={{
          backgroundColor: '#FAF7F2',
          padding: '3.5rem 0 4rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Section Title */}
          <ScrollReveal variant="fade-up">
            <div style={{ marginBottom: '2rem' }}>
              <h2
                style={{
                  fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#181D1A',
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                Offers for You
              </h2>
            </div>
          </ScrollReveal>

          {/* Offer Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.75rem',
            }}
          >
            {[
              {
                id: 'bundle-799',
                tagline: 'BUY ANY',
                priceText: '4 @ ₹799',
                potSubtext: 'WITH GROPOT',
                image: offer799Img,
                categoryTarget: 'seeds',
              },
              {
                id: 'bundle-999',
                tagline: 'BUY ANY',
                priceText: '4 @ ₹999',
                potSubtext: 'WITH KRISH POT',
                image: offer999Img,
                categoryTarget: 'plants',
              },
              {
                id: 'bundle-1199',
                tagline: 'BUY ANY',
                priceText: '4 @ ₹1199',
                potSubtext: 'WITH LAGOS POT',
                image: offer1199Img,
                categoryTarget: 'pots',
              },
            ].map((offer) => (
              <motion.div
                key={offer.id}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(13, 40, 24, 0.12)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backgroundColor: '#FAF5EE',
                  border: '1.5px solid #EAE3D5',
                  boxShadow: '0 8px 24px rgba(13, 40, 24, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '370px',
                }}
              >
                {/* Card Top Text Header + Circular Bundle Stamp */}
                <div
                  style={{
                    padding: '1.75rem 1.75rem 0.5rem 1.75rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  {/* Left Offer Typography */}
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        color: '#1B4332',
                        display: 'block',
                        marginBottom: '2px',
                      }}
                    >
                      {offer.tagline}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: 'clamp(2rem, 3vw, 2.5rem)',
                        fontWeight: 900,
                        color: '#0D2818',
                        margin: 0,
                        lineHeight: 1.1,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {offer.priceText}
                    </h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: '0.8125rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: '#1B4332',
                        display: 'block',
                        marginTop: '4px',
                      }}
                    >
                      {offer.potSubtext}
                    </span>
                  </div>

                  {/* Right Circular Stamp Badge */}
                  <div
                    style={{
                      width: '74px',
                      height: '74px',
                      borderRadius: '50%',
                      border: '2px dashed #1B4332',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px',
                      textAlign: 'center',
                      color: '#1B4332',
                      transform: 'rotate(-10deg)',
                      backgroundColor: 'rgba(255, 255, 255, 0.85)',
                      backdropFilter: 'blur(4px)',
                      boxShadow: '0 4px 12px rgba(27, 67, 50, 0.1)',
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontSize: '0.525rem', fontWeight: 800, textTransform: 'uppercase', lineHeight: 1.1, letterSpacing: '0.04em' }}>
                      BUILD YOUR OWN
                    </span>
                    <strong style={{ fontSize: '0.675rem', fontWeight: 900, textTransform: 'uppercase', color: '#0D2818', marginTop: '1px' }}>
                      BUNDLE
                    </strong>
                  </div>
                </div>

                {/* Center Banner Image */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '210px',
                    margin: '0.5rem 0',
                  }}
                >
                  <Image
                    src={offer.image}
                    alt={offer.priceText}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                {/* Bottom Button Row */}
                <div
                  style={{
                    padding: '0 1.75rem 1.5rem 1.75rem',
                    display: 'flex',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  <button
                    onClick={() => {
                      setActiveCategory(offer.categoryTarget);
                      const el = document.getElementById('category-products-section');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    style={{
                      backgroundColor: '#05472A',
                      color: '#FFFFFF',
                      padding: '0.75rem 2.25rem',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 6px 18px rgba(5, 71, 42, 0.25)',
                      transition: 'all 200ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#0D2818';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#05472A';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Shop Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BEGINNER-FRIENDLY SECTION (Matching Screenshot with Botanical Theme)
          ========================================================================= */}
      <section
        id="beginner-friendly-section"
        style={{
          backgroundColor: '#F9F8F3',
          padding: '3.5rem 0 4.5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Header Row with Title + Navigation Controls */}
          <ScrollReveal variant="fade-up">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: '#C86D51',
                    display: 'block',
                    marginBottom: '0.25rem',
                  }}
                >
                  Easy Care Specimen Flora
                </span>
                <h2
                  style={{
                    fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    fontWeight: 600,
                    color: '#181D1A',
                    margin: 0,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Beginner<span style={{ fontFamily: 'system-ui, sans-serif', padding: '0 0.1em' }}>-</span>friendly
                </h2>
              </div>

              {/* Scroll Navigation Arrow Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <button
                  onClick={() => scrollBeginner('left')}
                  aria-label="Scroll Left"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    color: '#0D2818',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
                    border: '1px solid #E5E0D5',
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#05472A';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                    e.currentTarget.style.color = '#0D2818';
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => scrollBeginner('right')}
                  aria-label="Scroll Right"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#05472A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(5, 71, 42, 0.25)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0D2818';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#05472A';
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Cards Carousel Container */}
          <div
            ref={beginnerScrollRef}
            className="categories-scroll-container"
            style={{
              display: 'flex',
              gap: '1.5rem',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              paddingBottom: '1.25rem',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {[
              {
                id: 'beg-1',
                name: 'Peace Lily Plant',
                subtitle: 'Stunning air-purifying plant',
                price: 299,
                mrp: 350,
                rating: '4.82',
                reviews: 435,
                image: peaceLilyImg,
                saleTag: 'Special Offer',
                slug: 'peace-lily-bloom',
              },
              {
                id: 'beg-2',
                name: 'Jade Mini Plant',
                subtitle: 'Easy-care lucky succulent',
                price: 249,
                mrp: 300,
                rating: '4.85',
                reviews: 410,
                image: jadePlantImg,
                saleTag: 'Special Offer',
                slug: 'jade-mini-plant',
              },
              {
                id: 'beg-3',
                name: 'Money Plant Golden',
                subtitle: 'Golden plant, attracts luck',
                price: 249,
                mrp: 300,
                rating: '4.9',
                reviews: 291,
                image: goldenMoneyImg,
                saleTag: 'Special Offer',
                slug: 'money-plant-golden',
              },
              {
                id: 'beg-4',
                name: 'Snake Plant - Golden Hahnii',
                subtitle: 'Compact, easy to care, air-purifying',
                price: 299,
                mrp: 350,
                rating: '4.85',
                reviews: 184,
                image: snakePlantImg,
                saleTag: 'Special Offer',
                slug: 'snake-plant-laurentii',
              },
              {
                id: 'beg-5',
                name: 'Peace Lily Variegata',
                subtitle: 'White variegated air-purifier',
                price: 349,
                mrp: 450,
                rating: '4.92',
                reviews: 512,
                image: peaceLilyImg,
                saleTag: 'Special Offer',
                slug: 'peace-lily-bloom',
              },
              {
                id: 'beg-6',
                name: 'Jade Plant Terracotta',
                subtitle: 'Lucky foliage in porous clay',
                price: 279,
                mrp: 340,
                rating: '4.88',
                reviews: 320,
                image: jadePlantImg,
                saleTag: 'Special Offer',
                slug: 'jade-mini-plant',
              },
              {
                id: 'beg-7',
                name: 'Neon Pothos Golden',
                subtitle: 'Trailing bright chartreuse vines',
                price: 269,
                mrp: 320,
                rating: '4.95',
                reviews: 248,
                image: goldenMoneyImg,
                saleTag: 'Special Offer',
                slug: 'money-plant-golden',
              },
              {
                id: 'beg-8',
                name: 'Sansevieria Laurentii',
                subtitle: 'Sword-shaped low maintenance',
                price: 319,
                mrp: 380,
                rating: '4.89',
                reviews: 367,
                image: snakePlantImg,
                saleTag: 'Special Offer',
                slug: 'snake-plant-laurentii',
              },
            ].map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -6, boxShadow: '0 16px 36px rgba(13, 40, 24, 0.12)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: '1.5px solid #EAE5DC',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
                  flexShrink: 0,
                  width: 'clamp(280px, 26vw, 320px)',
                }}
              >
                {/* Top Image Container */}
                <Link
                  href={`/products/${product.slug}`}
                  style={{
                    position: 'relative',
                    width: '100%',
                    paddingTop: '92%',
                    backgroundColor: '#F5ECE3',
                    overflow: 'hidden',
                    display: 'block',
                    cursor: 'pointer',
                  }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: 'cover', transition: 'transform 400ms ease' }}
                  />

                  {/* Top Left Sale Tag: ⚡ Thunder Sale */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      zIndex: 3,
                      backgroundColor: '#05472A',
                      color: '#FFFFFF',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.725rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.18)',
                    }}
                  >
                    <Zap size={12} fill="#F4A261" color="#F4A261" />
                    <span>{product.saleTag}</span>
                  </div>

                  {/* Bottom Left Rating Badge: 4.82 ★ | 435 */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      zIndex: 3,
                      backgroundColor: '#FFFFFF',
                      padding: '3px 9px',
                      borderRadius: '5px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#111111',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
                      border: '1px solid rgba(0, 0, 0, 0.06)',
                    }}
                  >
                    <span>{product.rating}</span>
                    <Star size={11} fill="#05472A" color="#05472A" />
                    <span style={{ color: '#C0C0C0', fontWeight: 300 }}>|</span>
                    <span style={{ color: '#666666', fontWeight: 400 }}>{product.reviews}</span>
                  </div>
                </Link>

                {/* Bottom Content Area */}
                <div
                  style={{
                    padding: '1.25rem 1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: '#111111',
                          lineHeight: 1.3,
                          margin: 0,
                          marginBottom: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        {product.name}
                      </h3>
                    </Link>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8125rem',
                        color: '#666666',
                        margin: 0,
                        marginBottom: '1rem',
                        lineHeight: 1.35,
                      }}
                    >
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Price & View Product Button Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Price Display */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.2rem',
                          fontWeight: 800,
                          color: '#111111',
                        }}
                      >
                        ₹{product.price}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.85rem',
                          color: '#999999',
                          textDecoration: 'line-through',
                        }}
                      >
                        ₹{product.mrp}
                      </span>
                    </div>

                    {/* Dark Forest Green Pill Button */}
                    <Link
                      href={`/products/${product.slug}`}
                      style={{
                        backgroundColor: '#05472A',
                        color: '#FFFFFF',
                        padding: '0.65rem 1.3rem',
                        borderRadius: '999px',
                        fontSize: '0.775rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(5, 71, 42, 0.2)',
                        transition: 'all 200ms ease',
                        cursor: 'pointer',
                      }}
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          TRANSFORM YOUR HOME SECTION (Aligned with GrowNaturals UI Theme)
          ========================================================================= */}
      <section
        id="transform-your-home-section"
        style={{
          backgroundColor: 'var(--color-background)',
          padding: '4rem 0 5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Section Header */}
          <ScrollReveal variant="fade-up">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-outfit)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#C86D51',
                  display: 'block',
                  marginBottom: '0.25rem',
                }}
              >
                Interior Botanical Styling
              </span>
              <h2
                style={{
                  fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                  fontWeight: 600,
                  color: '#181D1A',
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                Transform Your Home
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  color: '#666666',
                  marginTop: '0.4rem',
                  marginBottom: 0,
                }}
              >
                Curated botanical arrangements tailored for every sanctuary room
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Room Showcase Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '2.5rem',
            }}
          >
            {[
              {
                id: 'living-room',
                title: 'Living Room',
                tagline: 'Lush Foliage Sanctuary',
                image: spaceLivingRoomImg,
                categorySlug: 'plants',
              },
              {
                id: 'bedroom',
                title: 'Bedroom',
                tagline: 'Restful Air-Purifying Haven',
                image: spaceBedroomImg,
                categorySlug: 'plants',
              },
              {
                id: 'balcony',
                title: 'Balcony',
                tagline: 'Sun-Drenched Garden',
                image: spaceBalconyImg,
                categorySlug: 'seeds',
              },
              {
                id: 'office',
                title: 'Office',
                tagline: 'Productivity & Focus Corner',
                image: spaceOfficeImg,
                categorySlug: 'pots',
              },
            ].map((space) => (
              <motion.div
                key={space.id}
                initial="rest"
                whileHover="hover"
                animate="rest"
                variants={{
                  rest: { y: 0, boxShadow: '0 10px 30px rgba(13, 40, 24, 0.08)' },
                  hover: { y: -10, boxShadow: '0 28px 56px rgba(13, 40, 24, 0.22)' },
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'relative',
                  height: 'clamp(430px, 46vw, 500px)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid rgba(27, 67, 50, 0.12)',
                }}
                onClick={() => {
                  setActiveCategory(space.categorySlug);
                  const el = document.getElementById('category-products-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {/* Background Image with Parallax & Scale Motion */}
                <motion.div
                  variants={{
                    rest: { scale: 1, filter: 'brightness(0.95)' },
                    hover: { scale: 1.12, filter: 'brightness(1.05)' },
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <Image
                    src={space.image}
                    alt={space.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />
                </motion.div>

                {/* Dynamic Gradient Overlay */}
                <motion.div
                  variants={{
                    rest: { opacity: 0.7 },
                    hover: { opacity: 0.85 },
                  }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to bottom, rgba(13, 40, 24, 0.6) 0%, rgba(13, 40, 24, 0.1) 45%, rgba(13, 40, 24, 0.75) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Top Room Title & Descriptor */}
                <div
                  style={{
                    position: 'absolute',
                    top: '2rem',
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    zIndex: 2,
                    padding: '0 1.25rem',
                  }}
                >
                  <motion.h3
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -3 },
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily:
                        "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                      fontSize: 'clamp(1.55rem, 2.3vw, 1.95rem)',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      margin: 0,
                      textShadow: '0 2px 14px rgba(0, 0, 0, 0.6)',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.2,
                    }}
                  >
                    {space.title}
                  </motion.h3>

                  <motion.span
                    variants={{
                      rest: { opacity: 0.85, y: 0 },
                      hover: { opacity: 1, y: -2, color: '#F4A261' },
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.775rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'rgba(255, 255, 255, 0.9)',
                      display: 'block',
                      marginTop: '4px',
                      textShadow: '0 1px 6px rgba(0,0,0,0.5)',
                    }}
                  >
                    {space.tagline}
                  </motion.span>
                </div>

                {/* Bottom Floating Interactive CTA Button */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '1.75rem',
                    left: 0,
                    right: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}
                >
                  <motion.button
                    variants={{
                      rest: { scale: 1, backgroundColor: '#FFFFFF', color: '#0D2818', boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)' },
                      hover: { scale: 1.08, backgroundColor: '#05472A', color: '#FFFFFF', boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)' },
                    }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      padding: '0.75rem 2.25rem',
                      borderRadius: '999px',
                      fontSize: '0.8125rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Shop Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BOTANICAL PROMISE PROCESS JOURNEY SECTION (From Nursery to Living Space)
          ========================================================================= */}
      <section
        id="botanical-promise-section"
        style={{
          backgroundColor: '#0D2818',
          backgroundImage: 'radial-gradient(circle at 50% 20%, #1B4332 0%, #0D2818 85%)',
          color: '#FFFFFF',
          padding: '4.5rem 0 5.5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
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
              The GrowNaturals Difference
            </span>
            <h2
              style={{
                fontFamily:
                  "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Crafted Living Art for Your Space
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem',
                color: 'rgba(255, 255, 255, 0.75)',
                maxWidth: '680px',
                margin: '0.6rem auto 0 auto',
                lineHeight: 1.6,
              }}
            >
              From hand-propagated parent stock to climate-insulated delivery, experience our zero-compromise approach to indoor botanical living.
            </p>
          </div>

          {/* 4 Process Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {[
              {
                step: '01',
                title: 'Artisanal Propagation',
                desc: 'Propagated from champion parent specimens in peat-free organic substrate enriched with natural mycorrhizal nutrients.',
                image: farmCultivationImg,
                accentColor: '#00E676',
              },
              {
                step: '02',
                title: 'Light & Air Conditioning',
                desc: 'Pre-adapted inside climate glasshouses to typical home ambient light & humidity to guarantee zero leaf drop.',
                image: farmAcclimatizationImg,
                accentColor: '#F4A261',
              },
              {
                step: '03',
                title: 'Zero-Plastic Thermal Shield',
                desc: 'Encased in 100% recyclable honeycomb shock-absorbers with root moisture locks for 7-day transit freshness.',
                image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
                accentColor: '#C86D51',
              },
              {
                step: '04',
                title: 'Lifetime Botanist Support',
                desc: 'Includes unboxing setup guide, 30-day health guarantee, and 24/7 direct access to our expert plant care team.',
                image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
                accentColor: '#00E676',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial="rest"
                whileHover="hover"
                animate="rest"
                variants={{
                  rest: { y: 0, boxShadow: '0 12px 32px rgba(0, 0, 0, 0.3)' },
                  hover: { y: -10, boxShadow: '0 28px 56px rgba(0, 0, 0, 0.5)' },
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'relative',
                  height: 'clamp(440px, 46vw, 510px)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  backgroundColor: '#0D2818',
                  border: '1.5px solid rgba(255, 255, 255, 0.15)',
                  cursor: 'pointer',
                }}
              >
                {/* 100% Full Cover Background Image with Zoom Motion */}
                <motion.div
                  variants={{
                    rest: { scale: 1, filter: 'brightness(0.9)' },
                    hover: { scale: 1.12, filter: 'brightness(1.02)' },
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />
                </motion.div>

                {/* Dark Gradient Overlay for Text Legibility */}
                <motion.div
                  variants={{
                    rest: { opacity: 0.85 },
                    hover: { opacity: 0.92 },
                  }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(13, 40, 24, 0.98) 0%, rgba(13, 40, 24, 0.75) 45%, rgba(13, 40, 24, 0.2) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Floating Top-Left Step Index Badge */}
                <motion.div
                  variants={{
                    rest: { scale: 1, borderColor: 'rgba(255, 255, 255, 0.3)' },
                    hover: { scale: 1.1, borderColor: item.accentColor },
                  }}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    zIndex: 3,
                    backgroundColor: 'rgba(13, 40, 24, 0.85)',
                    backdropFilter: 'blur(8px)',
                    color: item.accentColor,
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    border: '1.5px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
                  }}
                >
                  {item.step}
                </motion.div>

                {/* Bottom Overlay Text Content Box */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '1.75rem 1.5rem 2rem 1.5rem',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                  }}
                >
                  <motion.h3
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -4 },
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily:
                        "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                      fontSize: 'clamp(1.35rem, 2vw, 1.6rem)',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      margin: 0,
                      marginBottom: '0.5rem',
                      lineHeight: 1.25,
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    variants={{
                      rest: { opacity: 0.85 },
                      hover: { opacity: 1, color: '#FFFFFF' },
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.875rem',
                      color: 'rgba(255, 255, 255, 0.8)',
                      margin: 0,
                      lineHeight: 1.5,
                      textShadow: '0 1px 6px rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    {item.desc}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          NEW ARRIVALS SECTION (Matching Screenshot with Botanical Theme)
          ========================================================================= */}
      <section
        id="new-arrivals-section"
        style={{
          backgroundColor: '#F9F8F3',
          padding: '3.5rem 0 4.5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Header Row: Title + View All link + Navigation Arrows */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-outfit)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#C86D51',
                  display: 'block',
                  marginBottom: '0.25rem',
                }}
              >
                Fresh Nursery Additions
              </span>
              <h2
                style={{
                  fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#181D1A',
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                New Arrivals
              </h2>
            </div>

            {/* Right Row: View All link + Arrows */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  const el = document.getElementById('category-products-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: '#1B4332',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  cursor: 'pointer',
                }}
              >
                View all
              </button>

              {/* Navigation Arrow Controls */}
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <button
                  onClick={() => scrollNewArrivals('left')}
                  aria-label="Scroll Left"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #EAE5DC',
                    color: '#0D2818',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0D2818';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                    e.currentTarget.style.color = '#0D2818';
                  }}
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={() => scrollNewArrivals('right')}
                  aria-label="Scroll Right"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#0D2818',
                    border: 'none',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(13, 40, 24, 0.2)',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1B4332';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#0D2818';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Cards Carousel Container */}
          <div
            ref={newArrivalsScrollRef}
            className="no-scrollbar"
            style={{
              display: 'flex',
              gap: '1.5rem',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              paddingBottom: '1.25rem',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {[
              {
                id: 'new-1',
                name: 'Lotus Bamboo Plant 3 sticks',
                subtitle: 'Plant of luck and harmony',
                price: 699,
                mrp: 800,
                rating: '5.0',
                reviews: 12,
                image: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'lotus-bamboo-3-sticks',
              },
              {
                id: 'new-2',
                name: 'Heart Hoya Plant',
                subtitle: 'Charming, heart-shaped leaf',
                price: 599,
                mrp: 700,
                rating: '4.57',
                reviews: 23,
                image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'heart-hoya-plant',
              },
              {
                id: 'new-3',
                name: 'Lotus Lucky Bamboo 5 Sticks',
                subtitle: 'Prosperity & good fortune',
                price: 649,
                mrp: 899,
                rating: '5.0',
                reviews: 12,
                image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'lotus-lucky-bamboo-5-sticks',
              },
              {
                id: 'new-4',
                name: 'Lucky Wheel Bamboo Plant',
                subtitle: 'Artisanal braided fortune bamboo',
                price: 1310,
                mrp: 1825,
                rating: '4.9',
                reviews: 48,
                image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'lucky-wheel-bamboo',
              },
              {
                id: 'new-5',
                name: 'Phalaenopsis Royal Orchid',
                subtitle: 'Elegant white cascading blooms',
                price: 1499,
                mrp: 1899,
                rating: '4.95',
                reviews: 36,
                image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'phalaenopsis-royal-orchid',
              },
              {
                id: 'new-6',
                name: 'Ficus Ginseng Bonsai',
                subtitle: 'Exotic miniature specimen tree',
                price: 999,
                mrp: 1299,
                rating: '4.88',
                reviews: 42,
                image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
                saleTag: 'Special Offer',
                slug: 'ficus-ginseng-bonsai',
              },
            ].map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -6, boxShadow: '0 16px 36px rgba(13, 40, 24, 0.12)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: '1.5px solid #EAE5DC',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
                  flexShrink: 0,
                  width: 'clamp(280px, 26vw, 320px)',
                }}
              >
                {/* Top Image Container */}
                <Link
                  href={`/products/${product.slug}`}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '270px',
                    backgroundColor: '#F7F6F0',
                    overflow: 'hidden',
                    display: 'block',
                    cursor: 'pointer',
                  }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />

                  {/* ⚡ Thunder Sale Badge */}
                  {product.saleTag && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: '#144026',
                        color: '#FFFFFF',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                        zIndex: 2,
                      }}
                    >
                      <Zap size={12} color="#4ADE80" fill="#4ADE80" />
                      <span>{product.saleTag}</span>
                    </div>
                  )}

                  {/* Rating Tag */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.92)',
                      backdropFilter: 'blur(6px)',
                      color: '#111111',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
                      zIndex: 2,
                    }}
                  >
                    <span>{product.rating}</span>
                    <Star size={11} color="#F4A261" fill="#F4A261" />
                    <span style={{ color: '#888888', fontWeight: 500 }}>| {product.reviews}</span>
                  </div>
                </Link>

                {/* Card Details Body */}
                <div
                  style={{
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                  }}
                >
                  <div>
                    <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
                      <h3
                        style={{
                          fontFamily:
                            "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          color: '#111111',
                          margin: 0,
                          marginBottom: '4px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          cursor: 'pointer',
                        }}
                      >
                        {product.name}
                      </h3>
                    </Link>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8125rem',
                        color: '#666666',
                        margin: 0,
                        marginBottom: '1rem',
                        lineHeight: 1.35,
                      }}
                    >
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Price & View Product Button Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Price Display */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.2rem',
                          fontWeight: 800,
                          color: '#111111',
                        }}
                      >
                        ₹{product.price}
                      </span>
                      {product.mrp && (
                        <span
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.875rem',
                            color: '#999999',
                            textDecoration: 'line-through',
                          }}
                        >
                          ₹{product.mrp}
                        </span>
                      )}
                    </div>

                    {/* View Product CTA Button */}
                    <Link
                      href={`/products/${product.slug}`}
                      style={{
                        backgroundColor: '#05472A',
                        color: '#FFFFFF',
                        padding: '0.65rem 1.3rem',
                        borderRadius: '999px',
                        fontSize: '0.775rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(5, 71, 42, 0.2)',
                        transition: 'all 200ms ease',
                        cursor: 'pointer',
                      }}
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY GROWNATURALS STANDS ALONE (Comparison Table Section)
          ========================================================================= */}
      <section
        id="comparison-section"
        style={{
          backgroundColor: '#FAF7F2',
          padding: '4.5rem 0 5.5rem 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          {/* Section Title Header */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#C86D51',
                display: 'block',
                marginBottom: '0.35rem',
              }}
            >
              The Gold Standard
            </span>
            <h2
              style={{
                fontFamily:
                  "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                fontWeight: 600,
                color: '#181D1A',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              GrowNaturals vs the Rest
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                color: '#666666',
                maxWidth: '620px',
                margin: '0.5rem auto 0 auto',
                lineHeight: 1.5,
              }}
            >
              See why plant collectors and interior designers trust GrowNaturals for living artpieces
            </p>
          </div>

          {/* 3D Elevated Comparison Table Container */}
          <div
            style={{
              maxWidth: '1240px',
              width: '100%',
              margin: '0 auto',
              position: 'relative',
              paddingTop: '24px',
              paddingBottom: '24px',
            }}
          >
            {/* Base Table Card Container */}
            <div
              style={{
                backgroundColor: '#FFFDF9',
                borderRadius: '24px',
                border: '1.5px solid #EAE3D2',
                boxShadow: '0 16px 45px rgba(13, 40, 24, 0.06)',
                overflow: 'hidden',
              }}
            >
              {/* Top Continuous Dark Green Header Bar */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  backgroundColor: '#0A2718',
                  padding: '1.4rem 0',
                  color: '#FFFFFF',
                  alignItems: 'center',
                }}
              >
                <div />
                <div
                  style={{
                    textAlign: 'center',
                    fontFamily:
                      "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                    fontSize: '1.35rem',
                    fontWeight: 600,
                  }}
                >
                  Local Nurseries
                </div>
                <div />
                <div
                  style={{
                    textAlign: 'center',
                    fontFamily:
                      "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                    fontSize: '1.35rem',
                    fontWeight: 600,
                  }}
                >
                  Others
                </div>
              </div>

              {/* Base Table Body Rows */}
              {[
                {
                  feature: 'Specimen Health & Vigour',
                  local: { text: 'Sub-Optimal Health', sub: '(No nursery audits)' },
                  others: { text: 'Inconsistent Vigour', sub: '' },
                },
                {
                  feature: 'Pest & Pathogen Control',
                  local: { text: 'Frequent Pest Issues', sub: '' },
                  others: { text: 'Possible risk', sub: '' },
                },
                {
                  feature: 'Soil & Bio-Nutrients',
                  local: { text: 'Raw Clay Soil', sub: '(Requires repotting)' },
                  others: { text: 'Synthetic Mix', sub: '' },
                },
                {
                  feature: 'Planter Vessel & Drainage',
                  local: { text: 'Plastic Nursery Wrap', sub: '(No drainage saucer)' },
                  others: { text: 'Basic Thin Pot', sub: '' },
                },
                {
                  feature: 'Cultivation Origin',
                  local: { text: 'Outsourced Traders', sub: '' },
                  others: { text: 'Mass Commercial Origin', sub: '' },
                },
                {
                  feature: 'After-Sale Support',
                  local: { text: 'None', sub: '' },
                  others: { text: 'None', sub: '' },
                },
                {
                  feature: 'Botanical Health Guarantee',
                  local: { text: 'No Guarantee', sub: '' },
                  others: { text: 'Conditional', sub: '' },
                },
                {
                  feature: 'Living Art Ecosystem',
                  local: { text: '✕', sub: '' },
                  others: { text: '✕', sub: '' },
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    alignItems: 'center',
                    backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F6F3E9',
                    borderTop: '1px solid #EAE3D2',
                    minHeight: '74px',
                  }}
                >
                  {/* Column 1: Feature Label */}
                  <div
                    style={{
                      padding: '1.1rem 1.5rem',
                      fontFamily:
                        "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: '#222222',
                      borderRight: '1px solid #EAE3D2',
                    }}
                  >
                    {row.feature}
                  </div>

                  {/* Column 2: Local Nurseries */}
                  <div
                    style={{
                      padding: '1rem',
                      textAlign: 'center',
                      borderRight: '1px solid #EAE3D2',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                    }}
                  >
                    <X size={16} color="#333333" strokeWidth={2.5} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#333333' }}>
                      {row.local.text}
                    </span>
                    {row.local.sub && (
                      <span style={{ fontSize: '0.725rem', color: '#777777' }}>
                        {row.local.sub}
                      </span>
                    )}
                  </div>

                  {/* Column 3: Reserved for 3D Pillar */}
                  <div />

                  {/* Column 4: Others */}
                  <div
                    style={{
                      padding: '1rem',
                      textAlign: 'center',
                      borderLeft: '1px solid #EAE3D2',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                    }}
                  >
                    {row.others.text === '✕' ? (
                      <X size={16} color="#333333" strokeWidth={2.5} />
                    ) : row.others.text === 'Inconsistent' || row.others.text === 'Varies; not consistent' || row.others.text === 'Conditional' ? (
                      <Minus size={16} color="#333333" strokeWidth={2.5} />
                    ) : (
                      <X size={16} color="#333333" strokeWidth={2.5} />
                    )}
                    {row.others.text !== '✕' && (
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#333333' }}>
                        {row.others.text}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* THE 3D OVERLAY HERO PILLAR (GrowNaturals Column) */}
            <div
              style={{
                position: 'absolute',
                top: '0px',
                bottom: '0px',
                left: 'calc(50% - 6px)',
                width: 'calc(25% + 12px)',
                backgroundColor: '#00874E',
                borderRadius: '20px',
                boxShadow:
                  '0 25px 55px -5px rgba(0, 135, 78, 0.45), 0 10px 25px rgba(0, 0, 0, 0.18)',
                zIndex: 25,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* 3D Pillar Header */}
              <div
                style={{
                  padding: '1.25rem 1rem 1.15rem 1rem',
                  textAlign: 'center',
                  backgroundColor: '#007A46',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#F8B64C',
                    color: '#0A2718',
                    padding: '3px 12px',
                    borderRadius: '999px',
                    fontSize: '0.625rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    marginBottom: '6px',
                  }}
                >
                  <Crown size={11} fill="#0A2718" />
                  RECOMMENDED
                </div>
                <h3
                  style={{
                    fontFamily:
                      "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    margin: 0,
                  }}
                >
                  GrowNaturals
                </h3>
              </div>

              {/* 3D Pillar Content Rows */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {[
                  { text: 'Botanist-Certified Healthy', tag: '3-Tier Nursery Audit' },
                  { text: '100% Organically Sanitized', tag: 'Neem Bio-Shield' },
                  { text: 'Pre-Potted Bio-Humus Mix', tag: '90-Day Slow Release' },
                  { text: 'Self-Watering Eco-Vessel', tag: 'Includes Matching Saucer' },
                  { text: 'Grown in Micro-Nurseries', tag: 'Climate Control Audited' },
                  { text: '24/7 AI Plant Doctor', tag: 'Resident Botanist Care' },
                  { text: 'Assured Quality', tag: '30-Day Free Replacement' },
                  { text: 'Complete Care Ecosystem', tag: 'Plants, Pots & AI Care' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      minHeight: '74px',
                      padding: '0.7rem 0.85rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      borderTop: idx > 0 ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
                    }}
                  >
                    <Check size={18} color="#FFD166" strokeWidth={3} style={{ marginBottom: '3px' }} />
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.text}
                    </span>
                    {item.tag && (
                      <span
                        style={{
                          backgroundColor: '#F8B64C',
                          color: '#0A2718',
                          padding: '2px 9px',
                          borderRadius: '999px',
                          fontSize: '0.625rem',
                          fontWeight: 800,
                          marginTop: '4px',
                          display: 'inline-block',
                        }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PLANT PROPORTION & SCALE VISUALIZER (Interactive S, M, L, XL Selector)
          ========================================================================= */}
      <section
        id="plant-size-visualizer-section"
        style={{
          backgroundColor: '#FAF7F2',
          padding: '4.5rem 0 5.5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '3rem',
              alignItems: 'center',
              backgroundColor: '#FFFDF9',
              borderRadius: '28px',
              border: '1.5px solid #EAE3D2',
              boxShadow: '0 18px 48px rgba(13, 40, 24, 0.05)',
              padding: 'clamp(1.5rem, 4vw, 3rem)',
              overflow: 'hidden',
            }}
          >
            {/* Left Column: 4-Image Interactive Carousel Visualizer */}
            <div
              className="no-scrollbar"
              style={{
                position: 'relative',
                width: '100%',
                height: 'clamp(380px, 46vw, 500px)',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 18px 45px rgba(13, 40, 24, 0.09)',
                backgroundColor: '#F5F1E8',
              }}
            >
              {/* Pre-rendered Sliding Track for 100% Instant Zero-Lag Rendering */}
              <div
                style={{
                  display: 'flex',
                  width: '100%',
                  height: '100%',
                  transform: `translateX(-${['S', 'M', 'L', 'XL'].indexOf(selectedPlantSize) * 100}%)`,
                  transition: 'none',
                }}
              >
                {[
                  { size: 'S' as const, label: 'Small', img: plantBySizeImg, top: '56%', left: '11%' },
                  { size: 'M' as const, label: 'Medium', img: plantBySizeImg, top: '44%', left: '32%' },
                  { size: 'L' as const, label: 'Large', img: plantBySizeImg, top: '34%', left: '54%' },
                  { size: 'XL' as const, label: 'XL (Tree)', img: plantBySizeImg, top: '14%', left: '80%' },
                ].map((item) => (
                  <div
                    key={item.size}
                    style={{
                      flex: '0 0 100%',
                      width: '100%',
                      height: '100%',
                      position: 'relative',
                      minWidth: '100%',
                      backgroundColor: '#E6DDD0',
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={`Plant Size ${item.label}`}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: 'center center' }}
                    />

                    {/* Target Pointer Pin attached to plant in active slide */}
                    <div
                      style={{
                        position: 'absolute',
                        top: item.top,
                        left: item.left,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 10,
                        pointerEvents: 'none',
                      }}
                    >
                      {/* Target Ring Dot */}
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: '#173324',
                          border: '3px solid #FFFFFF',
                          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)',
                          marginBottom: '2px',
                        }}
                      />

                      {/* Vertical Line */}
                      <div
                        style={{
                          width: '2px',
                          height: '36px',
                          backgroundColor: '#FFFFFF',
                          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
                        }}
                      />

                      {/* Tag Box */}
                      <div
                        style={{
                          backgroundColor: '#173324',
                          color: '#FFFFFF',
                          padding: '5px 16px',
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          fontWeight: 700,
                          fontFamily: 'var(--font-sans)',
                          letterSpacing: '0.02em',
                          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.3)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Previous Slide Arrow Button */}
              <button
                onClick={() => {
                  const sizes: Array<'S' | 'M' | 'L' | 'XL'> = ['S', 'M', 'L', 'XL'];
                  const idx = sizes.indexOf(selectedPlantSize);
                  const prevIdx = idx === 0 ? 3 : idx - 1;
                  setSelectedPlantSize(sizes[prevIdx]);
                }}
                aria-label="Previous Slide"
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid #EAE3D2',
                  color: '#0D2818',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
                  zIndex: 20,
                  transition: 'all 200ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#0D2818';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.92)';
                  e.currentTarget.style.color = '#0D2818';
                }}
              >
                <ChevronLeft size={20} />
              </button>

              {/* Carousel Next Slide Arrow Button */}
              <button
                onClick={() => {
                  const sizes: Array<'S' | 'M' | 'L' | 'XL'> = ['S', 'M', 'L', 'XL'];
                  const idx = sizes.indexOf(selectedPlantSize);
                  const nextIdx = idx === 3 ? 0 : idx + 1;
                  setSelectedPlantSize(sizes[nextIdx]);
                }}
                aria-label="Next Slide"
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid #EAE3D2',
                  color: '#0D2818',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
                  zIndex: 20,
                  transition: 'all 200ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#0D2818';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.92)';
                  e.currentTarget.style.color = '#0D2818';
                }}
              >
                <ChevronRight size={20} />
              </button>

              {/* Carousel Dot Indicators (Bottom) */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: '8px',
                  zIndex: 20,
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(6px)',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  border: '1px solid rgba(234, 227, 210, 0.8)',
                }}
              >
                {(['S', 'M', 'L', 'XL'] as const).map((size) => {
                  const isActive = selectedPlantSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedPlantSize(size)}
                      style={{
                        width: isActive ? '20px' : '8px',
                        height: '8px',
                        borderRadius: '999px',
                        backgroundColor: isActive ? '#0D2818' : '#C4B9A2',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'none',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Column: Controls & Information */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-outfit)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#C86D51',
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              >
                Spatial Proportion Guide
              </span>
              <h2
                style={{
                  fontFamily:
                    "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                  fontWeight: 600,
                  color: '#181D1A',
                  margin: 0,
                  marginBottom: '0.75rem',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                Find the perfect size
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  color: '#666666',
                  margin: 0,
                  marginBottom: '2rem',
                  lineHeight: 1.5,
                }}
              >
                Tap a size – we&apos;ll show you the real height next to home furniture.
              </p>

              {/* Interactive S, M, L, XL Button Selector Bar */}
              <div
                className="no-scrollbar"
                style={{
                  display: 'flex',
                  gap: '1rem',
                  marginBottom: '2.5rem',
                  flexWrap: 'wrap',
                }}
              >
                {(['S', 'M', 'L', 'XL'] as const).map((size) => {
                  const isActive = selectedPlantSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedPlantSize(size)}
                      style={{
                        minWidth: '68px',
                        height: '62px',
                        borderRadius: '16px',
                        backgroundColor: isActive ? '#EAF4EE' : '#FFFFFF',
                        border: isActive ? '2px solid #0D2818' : '1.5px solid #EAE3D2',
                        color: '#0D2818',
                        fontFamily:
                          "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isActive
                          ? '0 6px 16px rgba(13, 40, 24, 0.12)'
                          : '0 2px 6px rgba(0, 0, 0, 0.03)',
                        transition: 'none',
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.borderColor = '#0D2818';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.borderColor = '#EAE3D2';
                        }
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Bottom Details Row: Price + CTA */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid #EAE3D2',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                {/* Dynamic Price Display */}
                <div>
                  <span style={{ fontSize: '0.8125rem', color: '#777777', display: 'block', marginBottom: '2px' }}>
                    From
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.65rem',
                      fontWeight: 800,
                      color: '#0D2818',
                    }}
                  >
                    {selectedPlantSize === 'S' && '₹599'}
                    {selectedPlantSize === 'M' && '₹899'}
                    {selectedPlantSize === 'L' && '₹1,199'}
                    {selectedPlantSize === 'XL' && '₹1,599'}
                  </span>
                </div>

                {/* View Products CTA */}
                <button
                  onClick={() => {
                    router.push('/products');
                  }}
                  style={{
                    backgroundColor: '#05472A',
                    color: '#FFFFFF',
                    padding: '0.85rem 1.85rem',
                    borderRadius: '999px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 6px 18px rgba(5, 71, 42, 0.22)',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0D2818';
                    e.currentTarget.style.transform = 'scale(1.04)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#05472A';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  View Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          LANDSCAPING & BESPOKE BOTANICAL SHOWCASE CAROUSEL (Yellow, Red, Green Themes)
          ========================================================================= */}
      <section
        id="landscaping-showcase-section"
        style={{
          backgroundColor: '#FAF7F2',
          padding: '2.5rem 0 5rem 0',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            style={{
              position: 'relative',
              borderRadius: '32px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(13, 40, 24, 0.08)',
              border: '1px solid rgba(234, 227, 210, 0.8)',
            }}
          >
            {/* Sliding Track Container (Smooth Horizontal Slide, Zero Fade) */}
            <div
              style={{
                display: 'flex',
                width: '100%',
                transform: `translateX(-${landscapingSlide * 100}%)`,
                transition: 'transform 600ms cubic-bezier(0.25, 1, 0.5, 1)',
              }}
            >
              {[
                {
                  bgGradient: 'linear-gradient(135deg, #FFF6E0 0%, #FFE5AD 50%, #FFD685 100%)',
                  textColor: '#181D1A',
                  subtitleColor: '#6B5424',
                  accentTagColor: '#B87A00',
                  kicker: '01 / ESTATE LANDSCAPING',
                  title: 'Bespoke Landscaping, transformed.',
                  subtitle:
                    '3D CAD architectural modeling, soil & climate audits, and white-glove estate garden management.',
                  trust: 'Oberoi, Taj, DLF, Godrej, Sun Pharma & 50+ prestigious estates',
                  primaryBtnText: 'View Our Recent Works',
                  primaryBtnBg: '#05472A',
                  secondaryBtnText: 'Inquire Landscaping',
                  secondaryBtnBg: '#00B060',
                  image: landscapingImg,
                },
                {
                  bgGradient: 'linear-gradient(135deg, #FDEBD0 0%, #F9D5C5 50%, #F5B7B1 100%)',
                  textColor: '#181D1A',
                  subtitleColor: '#7A3F33',
                  accentTagColor: '#C86D51',
                  kicker: '02 / CORPORATE BIOPHILIA',
                  title: 'Corporate Greenery & Vertical Walls.',
                  subtitle:
                    'Designing lush living moss & foliage walls, indoor air-purifying installations for modern corporate headquarters.',
                  trust: 'Mercedes, Tata, Sun Pharma, Infosys & 60+ corporate sanctuaries',
                  primaryBtnText: 'View Our Recent Works',
                  primaryBtnBg: '#05472A',
                  secondaryBtnText: 'Corporate Solutions',
                  secondaryBtnBg: '#C86D51',
                  image: indoorPlantsImg,
                },
                {
                  bgGradient: 'linear-gradient(135deg, #E8F8F5 0%, #D1F2EB 50%, #A3E4D7 100%)',
                  textColor: '#181D1A',
                  subtitleColor: '#255E47',
                  accentTagColor: '#05472A',
                  kicker: '03 / GREEN GIFTING & DECOR',
                  title: 'Green Gifting, made effortless.',
                  subtitle:
                    'Curated luxury plant hampers, artisanal ceramic pots & eco-conscious green gifting for corporate and festive occasions.',
                  trust: 'Diwali hampers • Onboarding kits • Custom branding • GST Invoicing',
                  primaryBtnText: 'View Our Recent Works',
                  primaryBtnBg: '#05472A',
                  secondaryBtnText: 'Bulk Gifting Order',
                  secondaryBtnBg: '#00B060',
                  image: offer799Img,
                },
              ].map((slide, slideIdx) => (
                <div
                  key={slideIdx}
                  style={{
                    flex: '0 0 100%',
                    width: '100%',
                    minWidth: '100%',
                    background: slide.bgGradient,
                    padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(2rem, 5vw, 4rem)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                    gap: '2.5rem',
                    alignItems: 'center',
                    minHeight: '480px',
                    boxSizing: 'border-box',
                  }}
                >
                  {/* Left Column: Text & Action Controls */}
                  <div style={{ zIndex: 2 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-outfit)',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.14em',
                        color: slide.accentTagColor,
                        display: 'inline-block',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {slide.kicker}
                    </span>
                    <h2
                      style={{
                        fontFamily:
                          "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                        fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                        fontWeight: 600,
                        color: slide.textColor,
                        margin: 0,
                        marginBottom: '1rem',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.12,
                      }}
                    >
                      {slide.title}
                    </h2>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '1.05rem',
                        color: slide.subtitleColor,
                        margin: 0,
                        marginBottom: '1.75rem',
                        lineHeight: 1.6,
                        maxWidth: '540px',
                      }}
                    >
                      {slide.subtitle}
                    </p>

                    {/* Corporate / Trust Client Wording */}
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: slide.accentTagColor,
                        margin: 0,
                        marginBottom: '2.25rem',
                      }}
                    >
                      {slide.trust}
                    </p>

                    {/* Action Buttons: View Our Recent Works & Secondary CTA */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <button
                        onClick={() => {
                          router.push('/services');
                        }}
                        style={{
                          backgroundColor: slide.primaryBtnBg,
                          color: '#FFFFFF',
                          padding: '0.95rem 2.1rem',
                          borderRadius: '999px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.925rem',
                          fontWeight: 700,
                          border: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 8px 22px rgba(5, 71, 42, 0.25)',
                          transition: 'all 220ms ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.04)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        {slide.primaryBtnText}
                      </button>

                      <button
                        onClick={() => {
                          router.push('/contact');
                        }}
                        style={{
                          backgroundColor: slide.secondaryBtnBg,
                          color: '#FFFFFF',
                          padding: '0.95rem 2.1rem',
                          borderRadius: '999px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.925rem',
                          fontWeight: 700,
                          border: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 8px 22px rgba(0, 176, 96, 0.22)',
                          transition: 'all 220ms ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.04)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        {slide.secondaryBtnText}
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Hero Visual Frame */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: 'clamp(320px, 35vw, 420px)',
                      borderRadius: '24px',
                      overflow: 'hidden',
                      boxShadow: '0 18px 42px rgba(0, 0, 0, 0.15)',
                      border: '4px solid rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Previous Slide Button */}
            <button
              onClick={() => {
                setLandscapingSlide((prev) => (prev === 0 ? 2 : prev - 1));
              }}
              aria-label="Previous Slide"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                color: '#0D2818',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.18)',
                zIndex: 50,
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0D2818';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.color = '#0D2818';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Carousel Next Slide Button */}
            <button
              onClick={() => {
                setLandscapingSlide((prev) => (prev === 2 ? 0 : prev + 1));
              }}
              aria-label="Next Slide"
              style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                color: '#0D2818',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.18)',
                zIndex: 50,
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0D2818';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.color = '#0D2818';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <ChevronRight size={20} />
            </button>

            {/* Carousel Dot Indicators */}
            <div
              style={{
                position: 'absolute',
                bottom: '22px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '10px',
                zIndex: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(8px)',
                padding: '6px 16px',
                borderRadius: '999px',
                border: '1px solid rgba(234, 227, 210, 0.8)',
              }}
            >
              {[0, 1, 2].map((idx) => {
                const isActive = landscapingSlide === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setLandscapingSlide(idx)}
                    style={{
                      width: isActive ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '999px',
                      backgroundColor: isActive ? '#0D2818' : '#C4B9A2',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 280ms ease',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>





      {/* =========================================================================
          OUR STORY SECTION (Matching Founder Story Visual Design)
          ========================================================================= */}
      <section
        id="our-story-section"
        style={{
          backgroundColor: '#0D2818',
          backgroundImage: 'radial-gradient(ellipse at 80% 30%, #1B4332 0%, #0D2818 70%)',
          color: '#FFFFFF',
          padding: 'clamp(4rem, 6vw, 6rem) 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(2.5rem, 5vw, 4.5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left Column: Founder Photo Card with Badges */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 'clamp(420px, 48vw, 520px)',
                  borderRadius: '28px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                <Image
                  src="/our_story_founder.png"
                  alt="Sathyaraj - Founder & CEO Grow Naturals"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />

                {/* Dark Vignette Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(13, 40, 24, 0.9) 0%, rgba(13, 40, 24, 0.2) 50%, rgba(13, 40, 24, 0.4) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Top-Left Pill Badge: 5th Generation Plant Enthusiast */}
                <div
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    zIndex: 2,
                    backgroundColor: 'rgba(13, 40, 24, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(82, 183, 136, 0.4)',
                    color: '#EAF4EE',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                  }}
                >
                  5ᵗʰ GENERATION PLANT ENTHUSIAST
                </div>

                {/* Bottom Left Name & Subtitle Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: '24px',
                    zIndex: 2,
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                      fontSize: '1.45rem',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      margin: 0,
                      lineHeight: 1.1,
                      textShadow: '0 2px 10px rgba(0,0,0,0.6)',
                    }}
                  >
                    Sathyaraj
                  </h4>
                  <span
                    style={{
                      fontSize: '0.825rem',
                      color: 'rgba(255, 255, 255, 0.82)',
                      fontWeight: 500,
                      marginTop: '3px',
                      display: 'block',
                    }}
                  >
                    Founder & CEO · Grow Naturals
                  </span>
                </div>

                {/* Bottom Right Handwritten Cursive Signature */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '24px',
                    right: '24px',
                    zIndex: 2,
                    fontFamily: "'Nature', 'Playfair Display', cursive, sans-serif",
                    fontSize: '1.75rem',
                    color: '#F4A261',
                    fontWeight: 400,
                    transform: 'rotate(-6deg)',
                    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                  }}
                >
                  Sathyaraj
                </div>
              </div>
            </motion.div>

            {/* Right Column: Story Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                style={{
                  fontFamily: "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.4rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  margin: 0,
                  marginBottom: '1rem',
                  letterSpacing: '-0.02em',
                }}
              >
                Our Story.
              </h2>

              <h3
                style={{
                  fontFamily: "'Outfit', var(--font-outfit), sans-serif",
                  fontSize: 'clamp(1.35rem, 2.4vw, 1.8rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  margin: 0,
                  marginBottom: '1.5rem',
                  lineHeight: 1.3,
                }}
              >
                &quot;Bringing elevated{' '}
                <span style={{ color: '#F4A261', fontWeight: 800 }}>botanical luxury</span> into every living sanctuary.&quot;
              </h3>

              {/* Vertical Gold Accent Border Line Wrapper */}
              <div
                style={{
                  borderLeft: '2px solid #F4A261',
                  paddingLeft: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.975rem',
                    color: 'rgba(255, 255, 255, 0.88)',
                    lineHeight: 1.68,
                    margin: 0,
                  }}
                >
                  When Grow Naturals was founded by Sathyaraj, our vision was to redefine urban living by harmonizing nature with interior architecture. We realized that true botanical living is more than just owning a plant—it is about curating climate-acclimatized specimen flora, hand-thrown Tuscan terracotta, and 3D landscape masteries that breathe life into modern homes.
                </p>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.975rem',
                    color: 'rgba(255, 255, 255, 0.88)',
                    lineHeight: 1.68,
                    margin: 0,
                  }}
                >
                  Every plant nurtured in our micro-nurseries undergoes rigorous environmental adaptation and organic biophilia care, ensuring zero transit stress and flourishing beauty in your personal space.
                </p>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    margin: 0,
                    marginTop: '0.25rem',
                  }}
                >
                  Welcome to Grow Naturals—where nature meets luxury living. 🌿
                </p>
              </div>
            </motion.div>
          </div>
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
              <Link href="/products" className="btn btn-secondary btn-sm" style={{ gap: '6px', textDecoration: 'none' }}>
                <span>View All Botanicals</span>
                <ArrowRight size={14} />
              </Link>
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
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
                href="/products/blush-serenity-floral-bouquet"
                accentColor="#C86D51"
                bgGradient="transparent"
                glowColor="transparent"
                disableRouting={false}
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
                href="/products/scarlet-flamingo-anthurium"
                accentColor="#1B4332"
                bgGradient="transparent"
                glowColor="transparent"
                disableRouting={false}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          CUSTOMER REVIEWS & TESTIMONIALS CAROUSEL SECTION (MINIMALIST PASTEL CARDS)
          ========================================================================= */}
      <section
        id="customer-testimonials-section"
        style={{
          backgroundColor: '#FAF7F2',
          padding: 'clamp(4.5rem, 6vw, 6rem) 0',
          position: 'relative',
        }}
      >
        <div className="container">
          {/* Header Row: Title & Navigation Control Arrows */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '3rem',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-outfit)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: '#C86D51',
                  display: 'block',
                  marginBottom: '0.4rem',
                }}
              >
                Community Experiences
              </span>
              <h2
                style={{
                  fontFamily:
                    "'GooperDeck-semibold', 'GooperDeck7-SemiBold-Trial', 'Mitshuka', var(--font-serif)",
                  fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
                  fontWeight: 700,
                  color: '#181D1A',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                50,000+ plant lovers &amp; counting.
              </h2>
            </div>

            {/* Scroll Navigation Arrow Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.08, backgroundColor: '#0D2818', color: '#FFFFFF' }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollTestimonials('left')}
                aria-label="Scroll Testimonials Left"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  color: '#0D2818',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #E5E0D5',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                }}
              >
                <ChevronLeft size={22} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08, backgroundColor: '#0D2818', color: '#FFFFFF' }}
                whileTap={{ scale: 0.94 }}
                onClick={() => scrollTestimonials('right')}
                aria-label="Scroll Testimonials Right"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: '#05472A',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 18px rgba(5, 71, 42, 0.22)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                }}
              >
                <ChevronRight size={22} />
              </motion.button>
            </div>
          </div>

          {/* Testimonials Cards Scroll Container */}
          <div
            ref={testimonialScrollRef}
            className="no-scrollbar"
            style={{
              display: 'flex',
              gap: '1.5rem',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              paddingBottom: '1.75rem',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {[
              {
                id: 'rev-1',
                bgColor: '#E4C3D4',
                quote:
                  '"My Monstera Variegata arrived bigger and healthier than expected—and thriving after 4 days in transit to Jaipur!"',
                author: 'Nandini Shah',
                location: 'Jaipur',
                avatar:
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
              },
              {
                id: 'rev-2',
                bgColor: '#D5D7C9',
                quote:
                  '"The WhatsApp botanist desk saved my Fiddle-Leaf when the leaves yellowed. Felt like having a trusted garden expert on call."',
                author: 'Aditya Menon',
                location: 'Bengaluru',
                avatar:
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
              },
              {
                id: 'rev-3',
                bgColor: '#E4C3D4',
                quote:
                  '"Finally a plant company that truly cares after delivery. Replaced my transit-shocked Peace Lily in just 3 days with zero hassle."',
                author: 'Priya Ramanathan',
                location: 'Chennai',
                avatar:
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
              },
              {
                id: 'rev-4',
                bgColor: '#D5D7C9',
                quote:
                  '"Best botanical purchase I\'ve made for our penthouse balcony. The specimen trees are greener and healthier than any local nursery."',
                author: 'Gaurav Tripathi',
                location: 'Delhi',
                avatar:
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
              },
              {
                id: 'rev-5',
                bgColor: '#E4C3D4',
                quote:
                  '"Unboxing felt like receiving a high-end luxury gift. Hand-thrown terracotta pots, zero plastic packaging, and pre-potted bio humus!"',
                author: 'Ananya Deshmukh',
                location: 'Mumbai',
                avatar:
                  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
              },
              {
                id: 'rev-6',
                bgColor: '#D5D7C9',
                quote:
                  '"Ordered 12 office floor plants for our tech sanctuary. The 3D proportion viewer ensured every pot matched our workspace perfectly."',
                author: 'Vikramaditya Rao',
                location: 'Hyderabad',
                avatar:
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
              },
            ].map((review) => (
              <motion.div
                key={review.id}
                whileHover={{ y: -8, boxShadow: '0 20px 45px rgba(13, 40, 24, 0.12)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: review.bgColor,
                  borderRadius: '24px',
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
                  flexShrink: 0,
                  width: 'clamp(310px, 29vw, 370px)',
                  minHeight: '350px',
                }}
              >
                {/* 5 Dark Emerald Stars */}
                <div>
                  <div style={{ display: 'flex', gap: '5px', marginBottom: '1.5rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={19} fill="#0D2818" color="#0D2818" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: '#0D2818',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {review.quote}
                  </p>
                </div>

                {/* Author Info with Avatar & Verified Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginTop: '2rem',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      position: 'relative',
                      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={review.avatar}
                      alt={review.author}
                      fill
                      sizes="46px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: '#0D2818',
                        }}
                      >
                        {review.author}
                      </span>
                      {/* Verified Badge */}
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          backgroundColor: '#1DA1F2',
                          color: '#FFFFFF',
                          fontSize: '0.6rem',
                          fontWeight: 900,
                        }}
                      >
                        ✓
                      </span>
                    </div>

                    <span style={{ fontSize: '0.8rem', color: 'rgba(13, 40, 24, 0.7)', fontWeight: 500, display: 'block', marginTop: '2px' }}>
                      {review.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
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
                  <Link
                    href="/services"
                    className="btn btn-accent btn-lg"
                    style={{ backgroundColor: '#C86D51', border: 'none', boxShadow: '0 8px 24px rgba(200, 109, 81, 0.35)', textDecoration: 'none' }}
                  >
                    Explore Landscaping Services
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>



    </div>
  );
}
