'use client';

import React, { useState, useEffect } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [navTimer, setNavTimer] = useState<NodeJS.Timeout | null>(null);

  const handleMouseEnterNav = (label: string) => {
    if (navTimer) clearTimeout(navTimer);
    setHoveredNav(label);
  };

  const handleMouseLeaveNav = () => {
    const timer = setTimeout(() => {
      setHoveredNav(null);
    }, 180);
    setNavTimer(timer);
  };

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 15);
          ticking = false;
        });
        ticking = true;
      }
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
    }
  };

  const handlePreviewClick = (e: React.MouseEvent, featureName?: string) => {
    e.preventDefault();
    if (featureName) {
      showToast(`${featureName} is locked in preview mode.`, 'info');
    }
  };

  const navCategories = [
    {
      id: 'all-plants',
      label: 'ALL PLANTS',
      href: '/products',
      icon: Box,
      subcategories: [
        { name: 'Indoor Luxury Plants', href: '/products', description: 'Monstera, Fiddle Leaf Fig & Foliage', badge: 'Popular' },
        { name: 'Exotic Flowering Plants', href: '/category/flowers', description: 'Orchids, Jasmine & Anthuriums', badge: 'Exotic' },
        { name: 'Architectural Specimen Trees', href: '/category/landscaping', description: 'Mature Date Palms & Olive Trees' },
        { name: 'Air-Purifying Botanicals', href: '/products', description: 'Peace Lilies, Areca Palm & Ferns' },
        { name: 'Low-Maintenance Succulents', href: '/products', description: 'ZZ Plants, Sansevieria & Jade' },
      ],
    },
    {
      id: 'flowers',
      label: 'FLOWERS & FLORA',
      href: '/category/flowers',
      icon: Flower2,
      subcategories: [
        { name: 'Phalaenopsis Orchids', href: '/category/flowers?subcategory=exotic-orchids', description: 'Royal Cascades & Orchidarium Blooms', badge: 'Flagship' },
        { name: 'Fragrant Jasmines', href: '/category/flowers?subcategory=fragrant-plants', description: 'Night-blooming Mogra & Sambac' },
        { name: 'Anthuriums & Bloomers', href: '/category/flowers?subcategory=indoor-flowering', description: 'Ruby Flamingo spathes & indoor blossoms' },
        { name: 'Luxury Cut Floral Stems', href: '/category/flowers', description: 'Curated artisanal dining arrangements' },
      ],
    },
    {
      id: 'pots',
      label: 'POTS & PLANTERS',
      href: '/category/pots',
      icon: Box,
      subcategories: [
        { name: 'Hand-Thrown Terracotta', href: '/category/pots?subcategory=terracotta-pots', description: 'Artisanal porous clay urns', badge: 'Artisanal' },
        { name: 'Fiberstone Monoliths', href: '/category/pots?subcategory=fiberstone-planters', description: 'Matte Obsidian & Cement planters' },
        { name: 'Glazed Ceramic Vessels', href: '/category/pots?subcategory=ceramic-planters', description: 'Deep Emerald & Pearl stoneware' },
        { name: 'Smart Self-Watering Pots', href: '/category/pots', description: 'Hydro reservoirs with water meters' },
      ],
    },
    {
      id: 'landscaping',
      label: 'LANDSCAPING',
      href: '/category/landscaping',
      icon: TreeDeciduous,
      subcategories: [
        { name: '3D CAD Landscape Design', href: '/services', description: 'Photorealistic architectural modeling', badge: 'Bespoke' },
        { name: 'Terrace & Balcony Gardens', href: '/category/landscaping?subcategory=vertical-greenery', description: 'Urban rooftop sanctuary setups' },
        { name: 'Mature Specimen Logistics', href: '/category/landscaping?subcategory=specimen-trees', description: '12ft tree crane transport & planting' },
        { name: 'Automated Drip Irrigation', href: '/services', description: 'Smart Wi-Fi watering systems' },
      ],
    },
    {
      id: 'services',
      label: 'GARDEN SERVICES',
      href: '/services',
      icon: Compass,
      subcategories: [
        { name: 'Monthly Estate Concierge', href: '/services', description: 'Dedicated horticulturist visits', badge: 'Care' },
        { name: 'Soil pH & Light Audit', href: '/services', description: 'Light mapping & fertility analysis' },
        { name: 'Repotting & Root Aeration', href: '/services', description: 'Humus enrichment & root overhaul' },
        { name: 'Biophilic Corporate Walls', href: '/services', description: 'Living green walls & indoor air design' },
      ],
    },
    {
      id: 'quiz',
      label: 'PLANT QUIZ',
      href: '/quiz',
      icon: Sparkles,
      highlight: true,
      subcategories: [
        { name: '60-Second Plant Matcher', href: '/quiz', description: 'Matches plants to your exact room light', badge: 'AI Quiz' },
        { name: 'Pet-Safe Non-Toxic Finder', href: '/quiz', description: 'Non-toxic indoor selections for pets' },
        { name: 'Low-Light Office Matcher', href: '/quiz', description: 'Resilient botanical picks for low light' },
      ],
    },
    {
      id: 'plant-doctor',
      label: 'AI PLANT DOCTOR',
      href: '/plant-doctor',
      icon: Stethoscope,
      highlight: true,
      subcategories: [
        { name: 'Instant Leaf Scanner', href: '/plant-doctor', description: 'Upload photo for disease diagnosis', badge: 'AI Scanner' },
        { name: 'Water & Light Symptom Guide', href: '/plant-doctor', description: 'Diagnose yellowing & brown tips' },
        { name: 'Botanist Chat Consultation', href: '/plant-doctor', description: 'Connect with nursery specialists' },
      ],
    },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
        backgroundColor: '#FFFFFF',
        boxShadow: isScrolled
          ? '0 8px 30px rgba(13, 40, 24, 0.08)'
          : '0 2px 10px rgba(0, 0, 0, 0.03)',
        transition: 'box-shadow 300ms ease',
      }}
    >
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div
        style={{
          background: 'linear-gradient(90deg, #1B4332 0%, #2D6A4F 50%, #1B4332 100%)',
          color: '#EAF4EE',
          fontSize: '0.75rem',
          padding: isScrolled ? '0 1.25rem' : '0.4rem 1.25rem',
          maxHeight: isScrolled ? '0px' : '36px',
          opacity: isScrolled ? 0 : 1,
          overflow: 'hidden',
          borderBottom: isScrolled ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem' }}>
            <span style={{ color: '#F4A261' }}>🌿</span>
            <span>Complimentary White-Glove Delivery on Orders Above ₹999</span>
          </div>

          <div
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              fontSize: '0.75rem',
            }}
          >
            <Link href="/location" style={{ color: '#DCE4E0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
              <MapPin size={12} color="#F4A261" />
              <span>Nursery Locator</span>
            </Link>
            <Link href="/track-order" style={{ color: '#DCE4E0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
              <Truck size={12} />
              <span>Track Order</span>
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#DCE4E0', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}
            >
              <MessageCircle size={12} color="#25D366" />
              <span>WhatsApp Concierge</span>
            </a>
            <Link
              href="/admin"
              style={{
                color: '#F4A261',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                textDecoration: 'none',
              }}
            >
              <Lock size={11} />
              <span>Admin Portal</span>
            </Link>
          </div>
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
            gap: '1.5rem',
          }}
        >
          {/* Brand Logo & Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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

            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: isScrolled ? '0.65rem' : '0.85rem', textDecoration: 'none', transition: 'gap 300ms ease' }}>
              <div
                style={{
                  width: isScrolled ? '46px' : '58px',
                  height: isScrolled ? '46px' : '58px',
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
                  width={58}
                  height={58}
                  priority
                  unoptimized
                  style={{
                    objectFit: 'contain',
                    width: isScrolled ? '46px' : '58px',
                    height: isScrolled ? '46px' : '58px',
                    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: isScrolled ? '1.3rem' : '1.5rem',
                    fontWeight: 700,
                    color: '#0D2818',
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                    transition: 'font-size 300ms ease',
                  }}
                >
                  Grow Naturals
                </span>
                {!isScrolled && (
                  <span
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
                placeholder="Search plants, terracotta pots, orchids, garden services..."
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#F7F6F1',
                color: '#0D2818',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'background-color 200ms ease',
              }}
            >
              <Heart size={17} />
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
                          onClick={() => setAccountDropdownOpen(false)}
                          style={{
                            display: 'block',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.8125rem',
                            color: '#181D1A',
                            textDecoration: 'none',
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
                  href="/login"
                  aria-label="Sign In"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#F7F6F1',
                    color: '#0D2818',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                  }}
                >
                  <User size={17} />
                </Link>
              )}
            </div>

            {/* Cart Drawer Trigger */}
            <button
              onClick={openCart}
              aria-label={`Open shopping cart (${itemCount} items)`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '0.5rem 1.15rem',
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                borderRadius: '999px',
                fontSize: '0.78125rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(27, 67, 50, 0.25)',
                transition: 'all 200ms ease',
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
                }}
              >
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. CATEGORY NAVIGATION WITH LOCALIZED POPOVER DROPDOWNS (STAY ON HOME) */}
      <div
        className="desktop-nav"
        style={{ position: 'relative', backgroundColor: '#FFFFFF', borderTop: '1px solid #F0ECE1' }}
        onMouseLeave={handleMouseLeaveNav}
      >
        <div className="container">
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
            {navCategories.map((cat) => {
              const isHovered = hoveredNav === cat.label;

              return (
                <div
                  key={cat.label}
                  onMouseEnter={() => handleMouseEnterNav(cat.label)}
                  style={{ position: 'relative', padding: '0.25rem 0' }}
                >
                  <Link
                    href={cat.href}
                    onClick={() => setHoveredNav(null)}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8125rem',
                      fontWeight: isHovered ? 700 : 600,
                      letterSpacing: '0.05em',
                      color: cat.highlight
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
                    }}
                  >
                    <span>{cat.label}</span>
                    <ChevronDown
                      size={12}
                      style={{
                        transform: isHovered ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                        color: cat.highlight ? '#C86D51' : isHovered ? '#1B4332' : '#8E9E94',
                      }}
                    />
                    {cat.highlight && (
                      <span
                        style={{
                          backgroundColor: '#F8ECE7',
                          color: '#C86D51',
                          fontSize: '0.58rem',
                          fontWeight: 800,
                          padding: '1px 5px',
                          borderRadius: '4px',
                          textTransform: 'uppercase',
                        }}
                      >
                        AI
                      </span>
                    )}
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
                        backgroundColor: cat.highlight ? '#C86D51' : '#1B4332',
                        borderRadius: '2px',
                      }}
                    />
                  )}

                  {/* Compact Popover Dropdown */}
                  <AnimatePresence>
                    {isHovered && cat.subcategories && cat.subcategories.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        onMouseEnter={() => {
                          if (navTimer) clearTimeout(navTimer);
                        }}
                        onMouseLeave={handleMouseLeaveNav}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '320px',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '16px',
                          border: '1px solid #EAE6DC',
                          boxShadow: '0 18px 42px -10px rgba(13, 40, 24, 0.14)',
                          zIndex: 200,
                          padding: '0.5rem',
                          marginTop: '4px',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {cat.subcategories.map((sub, idx) => (
                            <Link
                              key={idx}
                              href={sub.href}
                              onClick={() => setHoveredNav(null)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.6rem 0.75rem',
                                borderRadius: '10px',
                                textDecoration: 'none',
                                transition: 'all 150ms ease',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#F4F7F5';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                              }}
                            >
                              <div style={{ flex: 1, minWidth: 0, paddingRight: '6px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                                  <span
                                    style={{
                                      fontSize: '0.85rem',
                                      fontWeight: 700,
                                      color: '#0D2818',
                                    }}
                                  >
                                    {sub.name}
                                  </span>
                                  {sub.badge && (
                                    <span
                                      style={{
                                        fontSize: '0.56rem',
                                        fontWeight: 800,
                                        padding: '1px 5px',
                                        borderRadius: '4px',
                                        backgroundColor: sub.badge === 'Flagship' || sub.badge === 'Bespoke' ? '#F8ECE7' : '#EAF4EE',
                                        color: sub.badge === 'Flagship' || sub.badge === 'Bespoke' ? '#C86D51' : '#1B4332',
                                        textTransform: 'uppercase',
                                      }}
                                    >
                                      {sub.badge}
                                    </span>
                                  )}
                                </div>
                                <span
                                  style={{
                                    fontSize: '0.725rem',
                                    color: '#647369',
                                    lineHeight: 1.25,
                                    display: 'block',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                  }}
                                >
                                  {sub.description}
                                </span>
                              </div>
                              <div style={{ color: '#1B4332', opacity: 0.4, flexShrink: 0 }}>
                                <ChevronRight size={14} />
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div
                          style={{
                            marginTop: '4px',
                            paddingTop: '6px',
                            borderTop: '1px solid #F0ECE1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            paddingLeft: '0.75rem',
                            paddingRight: '0.75rem',
                            paddingBottom: '0.25rem',
                          }}
                        >
                          <Link
                            href={cat.href}
                            onClick={() => setHoveredNav(null)}
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: '#1B4332',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              textDecoration: 'none',
                            }}
                          >
                            <span>Explore {cat.label}</span>
                            <ArrowRight size={12} />
                          </Link>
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
                placeholder="Search plants, pots, services..."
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
                <Link
                  key={cat.label}
                  href={cat.href}
                  onClick={() => setMobileMenuOpen(false)}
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
                  }}
                >
                  <span>{cat.label}</span>
                  <cat.icon size={16} color="#C86D51" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
