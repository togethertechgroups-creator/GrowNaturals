'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { ConfettiCanvas } from '@/components/ui/ConfettiCanvas';
import { Truck, Check, Sparkles, X, ArrowRight, Gift } from 'lucide-react';

export const CartOfferFloatingDock: React.FC = () => {
  const {
    items,
    itemCount,
    subtotal,
    isOfferUnlocked,
    amountNeededForOffer,
    offerProgress,
    isOpen,
    openCart,
  } = useCart();

  const [celebrationOpen, setCelebrationOpen] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  // Trigger celebration modal automatically when ₹2,500 target is unlocked!
  useEffect(() => {
    if (isOfferUnlocked && !hasCelebrated && itemCount > 0) {
      setCelebrationOpen(true);
      setHasCelebrated(true);
    }
  }, [isOfferUnlocked, hasCelebrated, itemCount]);

  // Reset celebration trigger if subtotal drops back below ₹2,500
  useEffect(() => {
    if (subtotal < 2500) {
      setHasCelebrated(false);
    }
  }, [subtotal]);

  if (itemCount === 0) return null;

  // Get image of first item in cart
  let firstItemImage = 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a85?auto=format&fit=crop&w=150&q=80';
  if (items.length > 0) {
    try {
      const parsed = JSON.parse(items[0].product.images);
      if (Array.isArray(parsed) && parsed.length > 0) {
        firstItemImage = parsed[0];
      }
    } catch {}
  }

  return (
    <>
      {/* 1. SLIM, WIDER, CLEARLY VISIBLE ANIMATED FLOATING DOCK BAR */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ x: '-50%', y: 60, opacity: 0 }}
            animate={{ x: '-50%', y: 0, opacity: 1 }}
            exit={{ x: '-50%', y: 60, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            style={{
              position: 'fixed',
              bottom: '16px',
              left: '50%',
              zIndex: 140,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'clamp(320px, 410px, 92vw)',
            }}
          >
            {/* Unified Luxury Botanical Dark Glass Pill Container */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                background: 'linear-gradient(135deg, #163E2B 0%, #0D2818 100%)',
                color: '#FFFFFF',
                borderRadius: '999px',
                padding: '0.32rem 0.55rem 0.32rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                boxShadow: '0 10px 30px rgba(8, 28, 17, 0.5)',
                border: '1.5px solid rgba(244, 162, 97, 0.4)',
                backdropFilter: 'blur(12px)',
                boxSizing: 'border-box',
              }}
            >
              {/* Offers Top Pill Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '-9px',
                  left: '18px',
                  backgroundColor: isOfferUnlocked ? '#15803D' : '#F4A261',
                  color: isOfferUnlocked ? '#FFFFFF' : '#0D2818',
                  borderRadius: '999px',
                  padding: '0px 7px',
                  fontSize: '0.52rem',
                  fontWeight: 800,
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '2px',
                  letterSpacing: '0.04em',
                }}
              >
                <span>OFFERS</span>
                <span style={{ fontSize: '0.45rem', lineHeight: 1 }}>▲</span>
              </div>

              {/* Left Section: Icon + Offer Text & ANIMATED PROGRESS BAR */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
                {/* Truck or Check Icon Container */}
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: isOfferUnlocked ? 'rgba(34, 197, 94, 0.2)' : 'rgba(244, 162, 97, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: `1px solid ${isOfferUnlocked ? '#22C55E' : '#F4A261'}`,
                  }}
                >
                  {isOfferUnlocked ? (
                    <Check size={13} color="#22C55E" strokeWidth={3} />
                  ) : (
                    <Truck size={12} color="#F4A261" />
                  )}
                </div>

                {/* Offer Text & ANIMATED PROGRESS BAR TRACK */}
                <div
                  onClick={openCart}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {isOfferUnlocked ? '🎉 ₹500 OFF UNLOCKED!' : 'Unlock ₹500 OFF'}
                    </span>
                    <span
                      style={{
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        color: isOfferUnlocked ? '#22C55E' : '#F4A261',
                      }}
                    >
                      {offerProgress}%
                    </span>
                  </div>

                  {/* CLEARLY VISIBLE ANIMATED PROGRESS BAR */}
                  <div
                    style={{
                      width: '100%',
                      height: '4px',
                      backgroundColor: 'rgba(255, 255, 255, 0.18)',
                      borderRadius: '999px',
                      overflow: 'hidden',
                      marginTop: '2px',
                      position: 'relative',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${offerProgress}%` }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="animated-progress-bar"
                      style={{
                        height: '100%',
                        borderRadius: '999px',
                        boxShadow: isOfferUnlocked ? '0 0 8px #22C55E' : '0 0 6px #F4A261',
                      }}
                    />
                  </div>

                  <span
                    style={{
                      fontSize: '0.6rem',
                      color: isOfferUnlocked ? '#86EFAC' : 'rgba(255, 255, 255, 0.85)',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      marginTop: '1px',
                    }}
                  >
                    {isOfferUnlocked ? (
                      'Instant ₹500 discount active'
                    ) : (
                      <>
                        Add <strong style={{ color: '#F4A261' }}>₹{amountNeededForOffer.toLocaleString('en-IN')}</strong> for ₹500 OFF
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Vertical Divider */}
              <div
                style={{
                  width: '1px',
                  height: '20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  margin: '0 1px',
                  flexShrink: 0,
                }}
              />

              {/* Right Brand Theme Cart Button */}
              <button
                onClick={openCart}
                style={{
                  backgroundColor: isOfferUnlocked ? '#15803D' : '#C86D51',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '0.3rem 0.65rem',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  boxShadow: isOfferUnlocked
                    ? '0 4px 12px rgba(21, 128, 61, 0.4)'
                    : '0 4px 12px rgba(200, 109, 81, 0.4)',
                  transition: 'all 200ms ease',
                  flexShrink: 0,
                }}
              >
                {/* Thumbnail Image */}
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    position: 'relative',
                    backgroundColor: '#FFFFFF',
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={firstItemImage}
                    alt="Cart product"
                    fill
                    sizes="20px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                {/* Text */}
                <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
                  <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, whiteSpace: 'nowrap' }}>
                    Cart
                  </span>
                  <span style={{ fontSize: '0.58rem', opacity: 0.9, fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CONGRATULATIONS CELEBRATION POPUP MODAL (Exact Replica of Image 2) */}
      <AnimatePresence>
        {celebrationOpen && (
          <>
            {/* HTML5 Party Confetti Explosion Cannon */}
            <ConfettiCanvas />

            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.25rem',
              }}
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCelebrationOpen(false)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(8, 28, 17, 0.75)',
                  backdropFilter: 'blur(8px)',
                }}
              />

              {/* Parchment Celebration Card */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '540px',
                  backgroundColor: '#FAF7F2',
                  borderRadius: '24px',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                  padding: '2.5rem 2rem 2rem 2rem',
                  border: '2px solid #D4AF37',
                  textAlign: 'center',
                  overflow: 'hidden',
                }}
              >
                {/* Close Button */}
                <button
                  onClick={() => setCelebrationOpen(false)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.06)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#4A5568',
                  }}
                >
                  <X size={18} />
                </button>

                {/* Floating Sparkle Elements */}
                <div style={{ position: 'absolute', top: '15px', left: '25px', color: '#D4AF37', opacity: 0.8 }}>
                  <Sparkles size={24} />
                </div>
                <div style={{ position: 'absolute', top: '20px', right: '55px', color: '#15803D', opacity: 0.8 }}>
                  <Gift size={22} />
                </div>

                {/* Script Header */}
                <p
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.4rem',
                    fontStyle: 'italic',
                    color: '#27523B',
                    margin: '0 0 0.5rem 0',
                    fontWeight: 600,
                  }}
                >
                  Thank you for being a valued customer!
                </p>

                {/* Gold Flourish Dividers */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                  <div style={{ height: '1px', width: '80px', backgroundColor: '#D4AF37' }} />
                  <span style={{ color: '#D4AF37', fontSize: '1rem' }}>🌿</span>
                  <div style={{ height: '1px', width: '80px', backgroundColor: '#D4AF37' }} />
                </div>

                {/* Main Offer Frame */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                  <div style={{ textAlign: 'left' }}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.08em', color: '#1E293B' }}>
                      SHOP FOR
                    </span>
                    <strong style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '1.85rem', fontWeight: 900, color: '#0F3020', lineHeight: 1 }}>
                      ₹2,500
                    </strong>
                    <span style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.825rem', fontWeight: 800, letterSpacing: '0.05em', color: '#1E293B' }}>
                      OR MORE & GET
                    </span>
                  </div>

                  <div style={{ width: '2px', height: '60px', backgroundColor: '#D4AF37', margin: '0 8px' }} />

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <strong
                      style={{
                        fontFamily: "var(--font-serif), 'Playfair Display', serif",
                        fontSize: 'clamp(3rem, 7vw, 4.2rem)',
                        fontWeight: 900,
                        color: '#0D2818',
                        lineHeight: 1,
                        letterSpacing: '-0.03em',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                      }}
                    >
                      ₹500
                    </strong>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', fontWeight: 900, color: '#0D2818', letterSpacing: '0.05em' }}>
                      OFF
                    </span>
                  </div>
                </div>

                {/* Dark Green Ribbon Banner */}
                <div
                  style={{
                    backgroundColor: '#0F3020',
                    color: '#FFFFFF',
                    padding: '0.65rem 1.25rem',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    boxShadow: '0 6px 16px rgba(15, 48, 32, 0.3)',
                    marginBottom: '1.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    border: '1px solid #D4AF37',
                  }}
                >
                  <span>🌿</span>
                  <span>INSTANT DISCOUNT ON YOUR PURCHASE</span>
                  <span>🌿</span>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button
                    onClick={() => {
                      setCelebrationOpen(false);
                      openCart();
                    }}
                    style={{
                      backgroundColor: '#15803D',
                      color: '#FFFFFF',
                      padding: '0.85rem 1.5rem',
                      borderRadius: '999px',
                      fontSize: '0.95rem',
                      fontWeight: 800,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 8px 24px rgba(21, 128, 61, 0.4)',
                      transition: 'all 200ms ease',
                    }}
                  >
                    <span>Claim ₹500 Discount & View Bag</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => setCelebrationOpen(false)}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#64748B',
                      border: 'none',
                      fontSize: '0.825rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Continue Browsing Catalog
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
