'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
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
  HelpCircle,
  Stethoscope,
  Flower2,
  TreeDeciduous,
  Box,
  Compass,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { customer, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setAccountDropdownOpen(false);
  }, [pathname]);

  const centerNavItems = [
    { label: 'Shop All', href: '/products', icon: Box },
    { label: 'Flowers', href: '/category/flowers', icon: Flower2 },
    { label: 'Pots', href: '/category/pots', icon: Box },
    { label: 'Landscaping', href: '/category/landscaping', icon: TreeDeciduous },
    { label: 'Services', href: '/services', icon: Compass },
    { label: 'Plant Quiz', href: '/quiz', icon: Sparkles },
    { label: 'Plant Doctor', href: '/plant-doctor', icon: Stethoscope },
  ];

  return (
    <>
      {/* =========================================================================
          3D FLOATING LUXURY BOTANICAL NAVBAR (LOGO LEFT, ALL BUTTONS CENTERED)
          ========================================================================= */}
      <header
        style={{
          position: 'sticky',
          top: '12px',
          zIndex: 'var(--z-header, 100)' as unknown as number,
          width: '100%',
          padding: '0 clamp(0.75rem, 2vw, 1.5rem)',
          marginBottom: '-74px',
          pointerEvents: 'none',
          transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            height: '62px',
            position: 'relative',
            backgroundColor: isScrolled
              ? 'rgba(13, 40, 24, 0.96)'
              : 'rgba(13, 40, 24, 0.90)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.20)',
            boxShadow: isScrolled
              ? '0 20px 40px -10px rgba(0, 0, 0, 0.55), 0 1px 2px rgba(255, 255, 255, 0.3) inset'
              : '0 14px 32px -8px rgba(13, 40, 24, 0.45), 0 1px 2px rgba(255, 255, 255, 0.35) inset',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 clamp(0.85rem, 1.5vw, 1.5rem)',
            pointerEvents: 'auto',
            transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* LEFT CORNER: Mobile Toggle & Logo Emblem Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            {/* Mobile Menu Toggle */}
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              style={{
                display: 'none',
                padding: '0.4rem',
                color: '#FFFFFF',
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo Emblem Badge in Left Corner */}
            <Link
              href="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                transition: 'transform 200ms ease',
              }}
            >
              <div
                style={{
                  height: '42px',
                  padding: '2px 14px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '999px',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  src={logoImg}
                  alt="Grow Naturals Logo"
                  height={34}
                  priority
                  style={{
                    height: '34px',
                    width: 'auto',
                    objectFit: 'contain',
                    borderRadius: '4px',
                  }}
                />
              </div>
            </Link>
          </div>

          {/* CENTER ZONE: ALL NAVIGATION BUTTONS */}
          <nav
            className="desktop-nav"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(0.1rem, 0.35vw, 0.35rem)',
              zIndex: 10,
              whiteSpace: 'nowrap',
            }}
          >
            {centerNavItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              const isHighlight = item.href === '/quiz' || item.href === '/plant-doctor';
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8125rem',
                    fontWeight: isActive || isHighlight ? 600 : 500,
                    color: isHighlight
                      ? 'var(--color-accent-gold)'
                      : isActive
                      ? '#FFFFFF'
                      : 'rgba(255, 255, 255, 0.9)',
                    letterSpacing: '0.015em',
                    padding: '0.35rem 0.55rem',
                    borderRadius: '999px',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.14)' : 'transparent',
                    transition: 'all var(--transition-fast)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Icon size={13} style={{ opacity: isActive || isHighlight ? 1 : 0.8 }} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT CORNER: ACTION BUTTONS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              style={{
                color: '#FFFFFF',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 200ms ease',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            >
              <Search size={15} />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="View wishlist"
              style={{
                position: 'relative',
                color: '#FFFFFF',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 200ms ease',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            >
              <Heart size={15} />
              {wishlistCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    backgroundColor: 'var(--color-accent)',
                    color: '#FFFFFF',
                    fontSize: '0.5625rem',
                    fontWeight: 700,
                    width: '15px',
                    height: '15px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Account Menu */}
            <div style={{ position: 'relative' }}>
              {customer ? (
                <div>
                  <button
                    onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '0.35rem 0.65rem',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.18)',
                      color: '#FFFFFF',
                      fontSize: '0.78125rem',
                      fontWeight: 500,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    }}
                  >
                    <User size={14} />
                    <span className="user-name-label">{customer.name.split(' ')[0]}</span>
                    <ChevronDown size={12} />
                  </button>

                  <AnimatePresence>
                    {accountDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: '115%',
                          backgroundColor: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-md)',
                          boxShadow: 'var(--shadow-elevated)',
                          minWidth: '190px',
                          zIndex: 200,
                          padding: '0.5rem 0',
                        }}
                      >
                        <div style={{ padding: '0.5rem 0.85rem', borderBottom: '1px solid var(--color-border-light)' }}>
                          <p style={{ fontSize: '0.78125rem', fontWeight: 600, color: 'var(--color-primary-dark)', margin: 0 }}>{customer.name}</p>
                          <p style={{ fontSize: '0.71875rem', color: 'var(--color-text-muted)', margin: 0 }}>{customer.email}</p>
                        </div>
                        <Link href="/account" style={{ display: 'block', padding: '0.5rem 0.85rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                          My Profile & Orders
                        </Link>
                        <Link href="/track-order" style={{ display: 'block', padding: '0.5rem 0.85rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                          Track Orders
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
                            padding: '0.5rem 0.85rem',
                            fontSize: '0.8125rem',
                            color: 'var(--color-error)',
                            borderTop: '1px solid var(--color-border-light)',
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
                  aria-label="Sign in"
                  style={{
                    color: '#FFFFFF',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 200ms ease',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                  }}
                >
                  <User size={15} />
                </Link>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={openCart}
              aria-label={`Open shopping cart (${itemCount} items)`}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.45rem 0.85rem',
                backgroundColor: 'var(--color-accent)',
                color: '#FFFFFF',
                borderRadius: '999px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                boxShadow: '0 6px 16px rgba(200, 109, 81, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.35)',
                transition: 'all var(--transition-fast)',
              }}
            >
              <ShoppingBag size={14} />
              <span className="cart-badge-count">{itemCount}</span>
            </button>

            {/* Admin Button */}
            <Link
              href="/admin"
              aria-label="Admin portal placeholder"
              className="desktop-nav"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '0.35rem 0.6rem',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                borderRadius: '999px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'rgba(255, 255, 255, 0.75)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
              title="Admin & ERP Portal (Coming Soon)"
            >
              <Lock size={11} color="rgba(255, 255, 255, 0.75)" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--color-overlay)',
              zIndex: 'var(--z-modal, 300)' as unknown as number,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: '100px',
              paddingLeft: '20px',
              paddingRight: '20px',
            }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              style={{
                backgroundColor: 'var(--color-surface)',
                width: '100%',
                maxWidth: '680px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-elevated)',
                padding: '2rem',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)' }}>
                  Search Botanical Catalog
                </h3>
                <button onClick={() => setSearchOpen(false)} style={{ color: 'var(--color-text-muted)' }}>
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
                  }
                }}
              >
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Search size={20} style={{ position: 'absolute', left: '16px', color: 'var(--color-text-subtle)' }} />
                  <input
                    type="text"
                    placeholder="Search orchids, terracotta urns, fiddle leaf fig, neem oil..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    style={{
                      width: '100%',
                      padding: '1rem 1rem 1rem 3rem',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '1rem',
                      backgroundColor: 'var(--color-background)',
                    }}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    style={{ position: 'absolute', right: '8px' }}
                  >
                    Search
                  </button>
                </div>
              </form>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Popular:</span>
                {['Phalaenopsis Orchid', 'Terracotta Urn', 'Fiddle Leaf Fig', 'Peace Lily', 'Neem Oil', 'Monstera'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/products?search=${encodeURIComponent(tag)}`}
                    onClick={() => setSearchOpen(false)}
                    style={{
                      fontSize: '0.78125rem',
                      padding: '4px 10px',
                      backgroundColor: 'var(--color-surface-soft)',
                      borderRadius: 'var(--radius-full)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '80px',
              left: '16px',
              right: '16px',
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              zIndex: 'var(--z-drawer, 200)' as unknown as number,
              padding: '1.5rem',
              boxShadow: 'var(--shadow-elevated)',
              maxHeight: 'calc(100vh - 64px)',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Link
                  href="/quiz"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.75rem',
                    backgroundColor: 'var(--color-primary-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                  }}
                >
                  <Sparkles size={16} />
                  <span>Plant Quiz</span>
                </Link>
                <Link
                  href="/plant-doctor"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.75rem',
                    backgroundColor: 'var(--color-accent-light)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--color-accent)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                  }}
                >
                  <Stethoscope size={16} />
                  <span>Plant Doctor</span>
                </Link>
              </div>

              {centerNavItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.6rem 0.5rem',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: 'var(--color-primary-dark)',
                    borderBottom: '1px solid var(--color-border-light)',
                  }}
                >
                  <item.icon size={16} color="var(--color-primary)" />
                  <span>{item.label}</span>
                </Link>
              ))}

              <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <Link href="/location" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  <MapPin size={15} /> Nursery & Studio Locator
                </Link>
                <Link href="/faq" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  <HelpCircle size={15} /> FAQs & Care Guides
                </Link>
                <Link
                  href="/admin"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    color: 'var(--color-text-muted)',
                    padding: '0.6rem',
                    backgroundColor: 'var(--color-surface-soft)',
                    borderRadius: 'var(--radius-sm)',
                    marginTop: '0.5rem',
                  }}
                >
                  <Lock size={14} /> Admin Portal (Coming Soon)
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
