'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '@/assets/grownaturalslogo.jpeg';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  Sparkles,
  Lock,
  ChevronDown,
  LogOut,
  MapPin,
  Stethoscope,
  Flower2,
  TreeDeciduous,
  Box,
  Compass,
  Truck,
  MessageCircle,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { customer, logout } = useAuth();
  const { showToast } = useToast();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const navTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Typewriter placeholder animation for Search bar
  const [placeholderText, setPlaceholderText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeletingPlaceholder, setIsDeletingPlaceholder] = useState(false);

  useEffect(() => {
    const searchPlaceholders = [
      'Search for plants...',
      'Search for pots...',
      'Search for garden services...',
      'Search for blooming orchids...',
      'Search for indoor botanicals...',
      'Search for estate landscaping...',
    ];
    const currentPhrase = searchPlaceholders[placeholderIndex];
    let timer: NodeJS.Timeout;

    if (isDeletingPlaceholder) {
      if (placeholderText.length > 0) {
        timer = setTimeout(() => {
          setPlaceholderText(currentPhrase.substring(0, placeholderText.length - 1));
        }, 35);
      } else {
        setIsDeletingPlaceholder(false);
        setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
        timer = setTimeout(() => {}, 250);
      }
    } else {
      if (placeholderText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setPlaceholderText(currentPhrase.substring(0, placeholderText.length + 1));
        }, 70);
      } else {
        timer = setTimeout(() => {
          setIsDeletingPlaceholder(true);
        }, 1800);
      }
    }

    return () => clearTimeout(timer);
  }, [placeholderText, isDeletingPlaceholder, placeholderIndex]);

  const handleMouseEnterNav = (label: string) => {
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    setHoveredNav(label);
  };

  const handleMouseLeaveNav = () => {
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = setTimeout(() => {
      setHoveredNav(null);
    }, 280);
  };

  useEffect(() => {
    lastScrollY.current = typeof window !== 'undefined' ? window.scrollY : 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 20);

      // Hide header when scrolling DOWN past 60px; reveal when scrolling UP
      if (currentScrollY <= 60) {
        setIsVisible(true);
      } else if (scrollDifference > 6) {
        // Scrolling DOWN -> vanish
        setIsVisible(false);
        setHoveredNav(null);
      } else if (scrollDifference < -6) {
        // Scrolling UP -> show
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountDropdownOpen(false);
    setHoveredNav(null);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const subcategoryFilterMap: Record<string, { type: string; value: string }> = {
    'Indoor Luxury Foliage': { type: 'special', value: 'Indoor Plants' },
    'Exotic Flowering Plants': { type: 'flower', value: 'Exotic Blooms' },
    'Architectural Specimen Trees': { type: 'special', value: 'Specimen Trees' },
    'Air-Purifying Botanicals': { type: 'special', value: 'Air Purifying' },
    'Low-Maintenance Succulents': { type: 'special', value: 'Low Maintenance' },
    'Rare Variegated Collector': { type: 'special', value: 'Indoor Plants' },
    'Pet-Safe Non-Toxic Plants': { type: 'special', value: 'Air Purifying' },
    'Bonsai & Mini Forests': { type: 'special', value: 'Specimen Trees' },
    'Terrarium & Glass Flora': { type: 'special', value: 'Low Maintenance' },
    'Curated Plant Bundles': { type: 'special', value: 'Popular' },
    'New Nursery Arrivals': { type: 'special', value: 'Popular' },
    'Shop by Room Light': { type: 'special', value: 'Indoor Plants' },
    'Care Level Selector': { type: 'special', value: 'Low Maintenance' },
  };

  const navCategorySlugMap: Record<string, string> = {
    'all-plants': 'all',
    'flowers': 'flowers',
    'pots': 'pots',
    'seeds': 'seeds',
    'care': 'care',
    'gifting': 'all',
    'landscaping': 'services',
    'plant-doctor': 'services',
  };

  const handleCategoryNavClick = (
    e: React.MouseEvent,
    navId: string,
    subName?: string
  ) => {
    e.preventDefault();
    setHoveredNav(null);
    setMobileMenuOpen(false);

    if (navId === 'plant-doctor') {
      router.push('/plant-doctor');
      return;
    }

    if (navId === 'quiz') {
      router.push('/quiz');
      return;
    }

    if (navId === 'services' || navId === 'landscaping') {
      router.push('/services');
      return;
    }

    const categorySlug = navCategorySlugMap[navId] || 'all';

    if (categorySlug && categorySlug !== 'all') {
      router.push(`/products?category=${categorySlug}`);
    } else {
      router.push('/products');
    }
  };

  const handlePreviewClick = (e: React.MouseEvent, featureName?: string) => {
    // Live mode enabled for all features
  };

  const navCategories = [
    {
      id: 'all-plants',
      label: 'ALL PLANTS',
      col1Title: 'Categories & Specimens',
      col1Items: [
        { name: 'Indoor Luxury Foliage', href: '/products?category=indoor', badge: 'POPULAR' },
        { name: 'Exotic Flowering Plants', href: '/products?category=flowers' },
        { name: 'Architectural Specimen Trees', href: '/products?category=outdoor' },
        { name: 'Air-Purifying Botanicals', href: '/products?category=indoor' },
        { name: 'Low-Maintenance Succulents', href: '/products?category=indoor' },
        { name: 'Rare Variegated Collector', href: '/products?category=indoor', badge: 'RARE' },
        { name: 'Pet-Safe Non-Toxic Plants', href: '/products?category=indoor' },
        { name: 'Bonsai & Mini Forests', href: '/products?category=outdoor' },
      ],
      col2Title: 'Shop By Living Space',
      col2Items: [
        { name: 'Living Room Statements', href: '/products?category=indoor' },
        { name: 'Bedroom Air Purifiers', href: '/products?category=indoor' },
        { name: 'Low-Light Office Desk', href: '/products?category=indoor' },
        { name: 'Balcony Sun Seekers', href: '/products?category=outdoor' },
        { name: '3D Room Size Visualizer', href: '/#plant-size-section', badge: 'INTERACTIVE' },
        { name: 'AI Leaf Health Doctor', href: '/plant-doctor', badge: 'FREE AI' },
      ],
      promo: {
        tag: 'SPECIMEN OF THE MONTH',
        title: 'Monstera Deliciosa Variegata',
        desc: 'Rare white marbled foliage in porous terracotta urn.',
        price: '₹1,299',
        oldPrice: '₹1,699',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80',
        href: '/products?category=indoor',
      },
    },
    {
      id: 'flowers',
      label: 'FLOWERS & FLORA',
      col1Title: 'Exotic Floral Collections',
      col1Items: [
        { name: 'Phalaenopsis Orchids', href: '/products?category=flowers', badge: 'BESTSELLER' },
        { name: 'Fragrant Night Jasmines', href: '/products?category=flowers' },
        { name: 'Anthuriums & Spathes', href: '/products/scarlet-flamingo-anthurium' },
        { name: 'Bougainvillea & Climbers', href: '/products?category=flowers' },
        { name: 'Artisanal Cut Stems', href: '/products/blush-serenity-floral-bouquet' },
        { name: 'Orchidarium Masterpieces', href: '/products?category=flowers' },
      ],
      col2Title: 'Floral Curations',
      col2Items: [
        { name: 'Blush Serenity Bouquet 3D', href: '/products/blush-serenity-floral-bouquet', badge: '3D PREVIEW' },
        { name: 'Scarlet Flamingo Anthurium 3D', href: '/products/scarlet-flamingo-anthurium', badge: '3D PREVIEW' },
        { name: 'Luxury Gifting Hampers', href: '/contact' },
        { name: 'Corporate Event Florals', href: '/services' },
      ],
      promo: {
        tag: 'BOTANICAL MASTERPIECE',
        title: 'Blush Serenity Floral Bouquet',
        desc: 'Curated arrangement of exotic orchids and garden roses.',
        price: '₹1,499',
        oldPrice: '₹1,999',
        image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=400&q=80',
        href: '/products/blush-serenity-floral-bouquet',
      },
    },
    {
      id: 'pots',
      label: 'POTS & PLANTERS',
      col1Title: 'Handcrafted Pottery',
      col1Items: [
        { name: 'Hand-Thrown Terracotta Urns', href: '/products?category=pots', badge: 'POPULAR' },
        { name: 'Fiberstone Monoliths', href: '/products?category=pots' },
        { name: 'Glazed Ceramic Stoneware', href: '/products?category=pots' },
        { name: 'Smart Self-Watering Pots', href: '/products?category=pots' },
        { name: 'Hanging Metal Cradles', href: '/products?category=pots' },
        { name: 'Teakwood & Marble Stands', href: '/products?category=pots' },
      ],
      col2Title: 'Finishes & Materials',
      col2Items: [
        { name: 'Porous Tuscan Clay', href: '/products?category=pots' },
        { name: 'Matte Obsidian Black', href: '/products?category=pots' },
        { name: 'Sage Green Glazed Ceramica', href: '/products?category=pots' },
        { name: 'Brass & Gold Rimmed Pots', href: '/products?category=pots' },
      ],
      promo: {
        tag: 'HANDCRAFTED',
        title: 'Tuscan Terracotta Urn Set',
        desc: 'Artisanal porous clay pots designed for optimal root aeration.',
        price: '₹899',
        oldPrice: '₹1,199',
        image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=80',
        href: '/products?category=pots',
      },
    },
    {
      id: 'seeds',
      label: 'SEEDS & SPROUTS',
      col1Title: 'Heirloom Organic Seeds',
      col1Items: [
        { name: 'Heirloom Flower Seeds', href: '/products?category=seeds' },
        { name: 'Organic Veggie & Tomato Seeds', href: '/products?category=seeds' },
        { name: 'Culinary Herb & Spice Seeds', href: '/products?category=seeds' },
        { name: 'Exotic Microgreen Trays', href: '/products?category=seeds', badge: 'EASY' },
        { name: 'Aromatic Herbal Tea Seeds', href: '/products?category=seeds' },
      ],
      col2Title: 'Germination & Care',
      col2Items: [
        { name: 'Bio-Humus Soil Mix', href: '/products?category=care' },
        { name: 'Organic Plant Food & Fertilizer', href: '/products?category=care' },
        { name: 'Self-Sowing Seed Pods', href: '/products?category=seeds' },
      ],
      promo: {
        tag: 'HEIRLOOM SEEDS',
        title: 'Exotic Culinary Herb Kit',
        desc: '5 organic seed varieties with coco peat discs & terracotta pots.',
        price: '₹499',
        oldPrice: '₹699',
        image: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a9b?auto=format&fit=crop&w=400&q=80',
        href: '/products?category=seeds',
      },
    },
    {
      id: 'landscaping',
      label: 'GARDEN SERVICES',
      col1Title: 'Bespoke Estate Services',
      col1Items: [
        { name: '3D CAD Landscape Architectural Design', href: '/services', badge: 'WHITE-GLOVE' },
        { name: 'Terrace & Balcony Sanctuary Setup', href: '/services' },
        { name: 'Corporate Living Moss Walls', href: '/services' },
        { name: 'Estate White-Glove Maintenance', href: '/services' },
      ],
      col2Title: 'Botanical Concierge',
      col2Items: [
        { name: '24/7 AI Leaf Health Scanner', href: '/plant-doctor', badge: 'FREE AI' },
        { name: 'WhatsApp Senior Horticulturist', href: '/plant-doctor' },
        { name: 'Soil & Micro-Climate Audits', href: '/services' },
        { name: 'Plant Matchmaker Quiz', href: '/quiz', badge: 'QUIZ' },
      ],
      promo: {
        tag: 'WHITE-GLOVE SERVICE',
        title: 'Bespoke Terrace Landscape',
        desc: 'Complete white-glove design, soil setup, and white-glove installation.',
        price: 'Custom Quote',
        oldPrice: '',
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&q=80',
        href: '/services',
      },
    },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
        fontFamily: "'Outfit', var(--font-outfit), var(--font-header), var(--font-sans), sans-serif",
        backgroundColor: '#FFFFFF',
        boxShadow: isScrolled
          ? '0 8px 30px rgba(13, 40, 24, 0.08)'
          : '0 2px 10px rgba(0, 0, 0, 0.03)',
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease',
      }}
    >
      {/* 1. TOP ANNOUNCEMENT BAR (Infinite Marquee Ticker) */}
      <div
        className="top-marquee-container"
        style={{
          background: 'linear-gradient(90deg, #0D2818 0%, #1B4332 50%, #0D2818 100%)',
          color: '#EAF4EE',
          fontSize: '0.725rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          padding: isScrolled ? '0' : '0.45rem 0',
          maxHeight: isScrolled ? '0px' : '34px',
          opacity: isScrolled ? 0 : 1,
          overflow: 'hidden',
          borderBottom: isScrolled ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="top-marquee-track">
          {[
            { icon: '🚚', text: 'COMPLIMENTARY WHITE-GLOVE EXPRESS DELIVERY ON ORDERS ABOVE ₹999' },
            { icon: '🌿', text: 'BUY ANY 3 BOTANICAL PLANTS & GET 1 HANDCRAFTED PLANTER FREE' },
            { icon: '✨', text: 'USE CODE GROW10 FOR EXTRA 10% OFF ON LUXURY ORCHIDS & POTS' },
            { icon: '🩺', text: 'FREE INSTANT AI PLANT DOCTOR HEALTH DIAGNOSIS' },
            { icon: '🪴', text: 'PREMIUM ARCHITECTURAL PLANTERS WITH LIFETIME DRAINAGE WARRANTY' },
            { icon: '🌟', text: 'BOOK A BESPOKE ESTATE LANDSCAPE DESIGN CONSULTATION TODAY' },
            { icon: '🚚', text: 'COMPLIMENTARY WHITE-GLOVE EXPRESS DELIVERY ON ORDERS ABOVE ₹999' },
            { icon: '🌿', text: 'BUY ANY 3 BOTANICAL PLANTS & GET 1 HANDCRAFTED PLANTER FREE' },
            { icon: '✨', text: 'USE CODE GROW10 FOR EXTRA 10% OFF ON LUXURY ORCHIDS & POTS' },
            { icon: '🩺', text: 'FREE INSTANT AI PLANT DOCTOR HEALTH DIAGNOSIS' },
            { icon: '🪴', text: 'PREMIUM ARCHITECTURAL PLANTERS WITH LIFETIME DRAINAGE WARRANTY' },
            { icon: '🌟', text: 'BOOK A BESPOKE ESTATE LANDSCAPE DESIGN CONSULTATION TODAY' },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 2.25rem',
              }}
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
              <span style={{ color: '#F4A261', opacity: 0.6, marginLeft: '1.75rem' }}>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. MAIN HEADER ROW (Brand Logo, Search Bar, User Actions) */}
      <div style={{ padding: isScrolled ? '0.4rem 0' : '0.65rem 0', borderBottom: '1px solid #EFECE5', transition: 'padding 300ms ease' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'clamp(0.4rem, 2vw, 1.5rem)',
          }}
        >
          {/* Brand Logo & Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              style={{
                display: 'none',
                padding: '0.4rem',
                color: '#0D2818',
                borderRadius: '8px',
                border: '1px solid #E3DFD5',
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: isScrolled ? '0.4rem' : '0.6rem', textDecoration: 'none', transition: 'gap 300ms ease' }}>
              <div
                style={{
                  width: isScrolled ? '40px' : '48px',
                  height: isScrolled ? '40px' : '48px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <Image
                  src={logoImg}
                  alt="Grow Naturals Logo"
                  width={48}
                  height={48}
                  priority
                  unoptimized
                  style={{
                    objectFit: 'contain',
                    width: isScrolled ? '40px' : '48px',
                    height: isScrolled ? '40px' : '48px',
                    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: isScrolled ? '1.15rem' : '1.3rem',
                    fontWeight: 700,
                    color: '#0D2818',
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                    transition: 'font-size 300ms ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Grow Naturals
                </span>
                {!isScrolled && (
                  <span
                    className="desktop-nav"
                    style={{
                      fontSize: '0.625rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      color: '#C86D51',
                      fontWeight: 700,
                      transition: 'all 200ms ease',
                    }}
                  >
                    Botanical Luxury Nursery
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Prominent Search Bar (Desktop Center) */}
          <div
            className="desktop-nav"
            style={{
              flex: 1,
              maxWidth: '520px',
              margin: '0 1rem',
            }}
          >
            <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '100%' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={placeholderText || 'Search for plants...'}
                style={{
                  width: '100%',
                  padding: '0.65rem 3rem 0.65rem 1.15rem',
                  backgroundColor: '#F7F6F1',
                  border: '1px solid #E3DFD5',
                  borderRadius: '999px',
                  fontSize: '0.85rem',
                  color: '#181D1A',
                  outline: 'none',
                  transition: 'all 200ms ease',
                }}
                onFocus={(e) => {
                  e.target.style.backgroundColor = '#FFFFFF';
                  e.target.style.borderColor = '#1B4332';
                  e.target.style.boxShadow = '0 0 0 3px rgba(27, 67, 50, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.backgroundColor = '#F7F6F1';
                  e.target.style.borderColor = '#E3DFD5';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="submit"
                aria-label="Search"
                style={{
                  position: 'absolute',
                  right: '5px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: '#1B4332',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 200ms ease',
                }}
              >
                <Search size={15} />
              </button>
            </form>
          </div>

          {/* User Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.35rem, 1.5vw, 0.75rem)' }}>
            <Link
              href="/plant-doctor"
              className="desktop-nav"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '0.45rem 0.85rem',
                borderRadius: '999px',
                backgroundColor: '#EAF4EE',
                color: '#1B4332',
                fontSize: '0.75rem',
                fontWeight: 700,
                textDecoration: 'none',
                border: '1px solid rgba(27, 67, 50, 0.15)',
                cursor: 'pointer',
              }}
            >
              <Stethoscope size={13} color="#1B4332" />
              <span>Plant Doctor</span>
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="View Wishlist"
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#F7F6F1',
                color: '#0D2818',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'background-color 200ms ease',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Heart size={16} />
              {wishlistCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    backgroundColor: '#C86D51',
                    color: '#FFFFFF',
                    fontSize: '0.58rem',
                    fontWeight: 700,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Account */}
            <div style={{ position: 'relative' }}>
              {customer ? (
                <div>
                  <button
                    onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '0.45rem 0.8rem',
                      borderRadius: '999px',
                      backgroundColor: '#F7F6F1',
                      color: '#0D2818',
                      fontSize: '0.78125rem',
                      fontWeight: 600,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <User size={15} />
                    <span className="user-name-label">{customer.name.split(' ')[0]}</span>
                    <ChevronDown size={12} />
                  </button>

                  <AnimatePresence>
                    {accountDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: '115%',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #E3DFD5',
                          borderRadius: '14px',
                          boxShadow: '0 12px 32px rgba(13, 40, 24, 0.12)',
                          minWidth: '200px',
                          zIndex: 200,
                          padding: '0.4rem 0',
                        }}
                      >
                        <div style={{ padding: '0.55rem 0.9rem', borderBottom: '1px solid #EFECE5' }}>
                          <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0D2818', margin: 0 }}>
                            {customer.name}
                          </p>
                          <p style={{ fontSize: '0.71875rem', color: '#647369', margin: 0 }}>{customer.email}</p>
                        </div>
                        <Link
                          href="/account"
                          onClick={() => {
                            setAccountDropdownOpen(false);
                          }}
                          style={{
                            display: 'block',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.8125rem',
                            color: '#181D1A',
                            textDecoration: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          My Profile & Orders
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setAccountDropdownOpen(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.8125rem',
                            color: 'var(--color-error)',
                            borderTop: '1px solid #EFECE5',
                            cursor: 'pointer',
                            background: 'none',
                            borderLeft: 'none',
                            borderRight: 'none',
                            borderBottom: 'none',
                          }}
                        >
                          <LogOut size={14} /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/account"
                  aria-label="Sign In"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#F7F6F1',
                    color: '#0D2818',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <User size={16} />
                </Link>
              )}
            </div>

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openCart();
              }}
              aria-label={`Open shopping cart (${itemCount} items)`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '0.45rem 0.85rem',
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                borderRadius: '999px',
                fontSize: '0.78125rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(27, 67, 50, 0.25)',
                transition: 'all 200ms ease',
                position: 'relative',
                zIndex: 10,
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={15} />
              <span className="desktop-nav">CART</span>
              <span
                style={{
                  backgroundColor: '#C86D51',
                  color: '#FFFFFF',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: '999px',
                  minWidth: '18px',
                  textAlign: 'center',
                }}
              >
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. CATEGORY NAVIGATION WITH STRAIGHT-ALIGNED MEGA MENU DROPDOWN */}
      <div
        className="desktop-nav"
        style={{ position: 'relative', backgroundColor: '#FFFFFF', borderTop: '1px solid #F0ECE1' }}
        onMouseLeave={handleMouseLeaveNav}
      >
        <div className="container" style={{ position: 'relative' }}>
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(0.75rem, 1.6vw, 1.85rem)',
              padding: isScrolled ? '0.35rem 0' : '0.55rem 0',
              transition: 'padding 300ms ease',
            }}
          >
            {navCategories.map((cat, catIdx) => {
              const isHovered = hoveredNav === cat.label;
              const isRightSide = catIdx >= 3; // Align to right edge for last items so it stays on-screen

              const categorySlug = navCategorySlugMap[cat.id] || 'all';
              const categoryHref =
                cat.id === 'landscaping' || cat.id === 'services'
                  ? '/services'
                  : cat.id === 'plant-doctor'
                  ? '/plant-doctor'
                  : cat.id === 'quiz'
                  ? '/quiz'
                  : categorySlug && categorySlug !== 'all'
                  ? `/products?category=${categorySlug}`
                  : '/products';

              return (
                <div
                  key={cat.label}
                  onMouseEnter={() => handleMouseEnterNav(cat.label)}
                  style={{ position: 'relative', padding: '0.25rem 0' }}
                >
                  <Link
                    href={categoryHref}
                    onClick={() => {
                      setHoveredNav(null);
                      setMobileMenuOpen(false);
                    }}
                    style={{
                      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                      fontSize: '0.8125rem',
                      fontWeight: isHovered ? 700 : 600,
                      letterSpacing: '0.05em',
                      color: (cat as any).highlight
                        ? '#C86D51'
                        : isHovered
                        ? '#1B4332'
                        : '#2D3748',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '0.35rem 0.6rem',
                      borderRadius: '8px',
                      backgroundColor: isHovered ? '#F4F7F5' : 'transparent',
                      transition: 'all 180ms ease',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{cat.label}</span>
                    <ChevronDown
                      size={12}
                      style={{
                        transform: isHovered ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                        color: (cat as any).highlight ? '#C86D51' : isHovered ? '#1B4332' : '#8E9E94',
                      }}
                    />
                  </Link>

                  {/* Active Link Indicator Line */}
                  {isHovered && (
                    <motion.div
                      layoutId="navActiveIndicator"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: '0.6rem',
                        right: '0.6rem',
                        height: '2px',
                        backgroundColor: (cat as any).highlight ? '#C86D51' : '#1B4332',
                        borderRadius: '2px',
                      }}
                    />
                  )}

                  {/* Mega Menu Overlay - Aligned Directly Below This Hovered Button */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.99 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        onMouseEnter={() => {
                          if (navTimerRef.current) {
                            clearTimeout(navTimerRef.current);
                            navTimerRef.current = null;
                          }
                        }}
                        onMouseLeave={handleMouseLeaveNav}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: isRightSide ? 'auto' : 0,
                          right: isRightSide ? 0 : 'auto',
                          width: 'min(720px, 90vw)',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '16px',
                          border: '1px solid #EAE5DC',
                          boxShadow: '0 20px 50px rgba(13, 40, 24, 0.14)',
                          zIndex: 9999,
                          padding: '1.25rem 1.5rem',
                          marginTop: '4px',
                          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                        }}
                      >
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1.05fr 1.05fr 1.25fr',
                            gap: '1.25rem',
                            alignItems: 'start',
                          }}
                        >
                          {/* Column 1: Subcategories */}
                          <div>
                            <h4
                              style={{
                                fontFamily: "'Inter', -apple-system, sans-serif",
                                fontSize: '0.725rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                color: '#C86D51',
                                margin: '0 0 0.75rem 0',
                                paddingBottom: '0.4rem',
                                borderBottom: '1px solid #F0ECE1',
                              }}
                            >
                              {cat.col1Title}
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                              {cat.col1Items?.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={item.href}
                                  onClick={() => setHoveredNav(null)}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.38rem 0.5rem',
                                    borderRadius: '6px',
                                    fontSize: '0.8125rem',
                                    fontWeight: 500,
                                    color: '#334155',
                                    textDecoration: 'none',
                                    fontFamily: "'Inter', -apple-system, sans-serif",
                                    transition: 'all 140ms ease',
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#F1F5F9';
                                    e.currentTarget.style.color = '#0F172A';
                                    e.currentTarget.style.paddingLeft = '0.7rem';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = '#334155';
                                    e.currentTarget.style.paddingLeft = '0.5rem';
                                  }}
                                >
                                  <span>{item.name}</span>
                                  {item.badge && (
                                    <span
                                      style={{
                                        fontSize: '0.58rem',
                                        fontWeight: 700,
                                        padding: '2px 6px',
                                        borderRadius: '999px',
                                        backgroundColor:
                                          item.badge === 'RARE' ? 'rgba(200, 109, 81, 0.12)' : 'rgba(27, 67, 50, 0.1)',
                                        color: item.badge === 'RARE' ? '#C86D51' : '#1B4332',
                                      }}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Column 2: Curated Spaces */}
                          <div>
                            <h4
                              style={{
                                fontFamily: "'Inter', -apple-system, sans-serif",
                                fontSize: '0.725rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                color: '#05472A',
                                margin: '0 0 0.75rem 0',
                                paddingBottom: '0.4rem',
                                borderBottom: '1px solid #F0ECE1',
                              }}
                            >
                              {cat.col2Title}
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                              {cat.col2Items?.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={item.href}
                                  onClick={() => setHoveredNav(null)}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.38rem 0.5rem',
                                    borderRadius: '6px',
                                    fontSize: '0.8125rem',
                                    fontWeight: 500,
                                    color: '#334155',
                                    textDecoration: 'none',
                                    fontFamily: "'Inter', -apple-system, sans-serif",
                                    transition: 'all 140ms ease',
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#F1F5F9';
                                    e.currentTarget.style.color = '#0F172A';
                                    e.currentTarget.style.paddingLeft = '0.7rem';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = '#334155';
                                    e.currentTarget.style.paddingLeft = '0.5rem';
                                  }}
                                >
                                  <span>{item.name}</span>
                                  {item.badge && (
                                    <span
                                      style={{
                                        fontSize: '0.58rem',
                                        fontWeight: 700,
                                        padding: '2px 6px',
                                        borderRadius: '999px',
                                        backgroundColor: 'rgba(244, 162, 97, 0.18)',
                                        color: '#B87A00',
                                      }}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Column 3: Promo Card */}
                          {cat.promo && (
                            <div
                              style={{
                                backgroundColor: '#F8FAFC',
                                borderRadius: '14px',
                                padding: '1rem',
                                border: '1px solid #E2E8F0',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                height: '100%',
                                boxSizing: 'border-box',
                              }}
                            >
                              <div>
                                <div
                                  style={{
                                    position: 'relative',
                                    width: '100%',
                                    height: '105px',
                                    borderRadius: '10px',
                                    overflow: 'hidden',
                                    marginBottom: '0.65rem',
                                  }}
                                >
                                  <Image
                                    src={cat.promo.image}
                                    alt={cat.promo.title}
                                    fill
                                    sizes="260px"
                                    style={{ objectFit: 'cover' }}
                                  />
                                  <span
                                    style={{
                                      position: 'absolute',
                                      top: '6px',
                                      left: '6px',
                                      backgroundColor: '#0F172A',
                                      color: '#FFFFFF',
                                      fontSize: '0.58rem',
                                      fontWeight: 700,
                                      letterSpacing: '0.06em',
                                      padding: '2px 7px',
                                      borderRadius: '999px',
                                      fontFamily: "'Inter', sans-serif",
                                    }}
                                  >
                                    {cat.promo.tag}
                                  </span>
                                </div>

                                <h5
                                  style={{
                                    fontFamily: "'Inter', -apple-system, sans-serif",
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                    color: '#0F172A',
                                    margin: '0 0 0.15rem 0',
                                  }}
                                >
                                  {cat.promo.title}
                                </h5>
                                <p
                                  style={{
                                    fontSize: '0.72rem',
                                    color: '#64748B',
                                    margin: '0 0 0.6rem 0',
                                    lineHeight: 1.35,
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  {cat.promo.desc}
                                </p>
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.35rem' }}>
                                <div>
                                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0F172A', fontFamily: "'Inter', sans-serif" }}>
                                    {cat.promo.price}
                                  </span>
                                  {cat.promo.oldPrice && (
                                    <span style={{ fontSize: '0.72rem', color: '#94A3B8', textDecoration: 'line-through', marginLeft: '5px', fontFamily: "'Inter', sans-serif" }}>
                                      {cat.promo.oldPrice}
                                    </span>
                                  )}
                                </div>
                                <Link
                                  href={cat.promo.href}
                                  onClick={() => setHoveredNav(null)}
                                  style={{
                                    backgroundColor: '#05472A',
                                    color: '#FFFFFF',
                                    padding: '0.38rem 0.8rem',
                                    borderRadius: '999px',
                                    fontSize: '0.72rem',
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontFamily: "'Inter', sans-serif",
                                    transition: 'background-color 200ms ease',
                                  }}
                                >
                                  <span>Shop Now</span>
                                  <ArrowRight size={11} />
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 4. MOBILE MENU DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E3DFD5',
              padding: '1.25rem',
              overflow: 'hidden',
            }}
          >
            <form onSubmit={handleSearchSubmit} style={{ position: 'relative', marginBottom: '1.25rem' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={placeholderText || 'Search for plants...'}
                style={{
                  width: '100%',
                  padding: '0.65rem 2.5rem 0.65rem 1rem',
                  backgroundColor: '#F5F3ED',
                  border: '1px solid #E3DFD5',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                }}
              />
              <button
                type="submit"
                aria-label="Search"
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#1B4332',
                }}
              >
                <Search size={18} />
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {navCategories.map((cat) => (
                <a
                  key={cat.label}
                  href="#"
                  onClick={(e) => handleCategoryNavClick(e, cat.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#0D2818',
                    textDecoration: 'none',
                    borderBottom: '1px solid #F5F3ED',
                    cursor: 'pointer',
                  }}
                >
                  <span>{cat.label}</span>
                  <ChevronRight size={16} color="#C86D51" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
