'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  Truck,
  Check,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    discountAmount,
    couponCode,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    total,
    itemCount,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const ok = applyCoupon(inputCoupon);
    if (!ok) {
      setCouponError(true);
    } else {
      setCouponError(false);
      setInputCoupon('');
    }
  };

  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--color-overlay)',
              zIndex: 'var(--z-drawer, 200)' as unknown as number,
            }}
          />

          {/* Sliding Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 240 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '460px',
              backgroundColor: 'var(--color-surface)',
              boxShadow: 'var(--shadow-drawer)',
              zIndex: ('var(--z-drawer, 200)' as unknown as number) + 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid var(--color-border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={20} color="var(--color-primary)" />
                <h3 style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)', margin: 0 }}>
                  Your Botanical Bag
                </h3>
                <span
                  style={{
                    backgroundColor: 'var(--color-surface-soft)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--color-primary)',
                  }}
                >
                  {itemCount}
                </span>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart drawer"
                style={{
                  color: 'var(--color-text-muted)',
                  padding: '4px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div
              style={{
                padding: '0.85rem 1.5rem',
                backgroundColor: subtotal >= freeShippingThreshold ? '#F0F9F4' : 'var(--color-surface-soft)',
                borderBottom: '1px solid var(--color-border-light)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', fontSize: '0.8125rem' }}>
                <Truck size={15} color={subtotal >= freeShippingThreshold ? 'var(--color-primary)' : 'var(--color-accent)'} />
                {subtotal >= freeShippingThreshold ? (
                  <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                    🎉 Unlocked: Complimentary White-Glove Nursery Delivery!
                  </span>
                ) : (
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    Add <strong>₹{amountNeededForFreeShipping}</strong> more for Complimentary Delivery
                  </span>
                )}
              </div>
              <div
                style={{
                  height: '5px',
                  width: '100%',
                  backgroundColor: 'var(--color-border)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${freeShippingProgress}%`,
                    backgroundColor: subtotal >= freeShippingThreshold ? 'var(--color-primary)' : 'var(--color-accent)',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>

            {/* Item List Scroll Area */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {items.length === 0 ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    textAlign: 'center',
                    padding: '2rem 1rem',
                  }}
                >
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-surface-soft)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-text-subtle)',
                      marginBottom: '1rem',
                    }}
                  >
                    <ShoppingBag size={32} />
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                    Your bag is empty
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', maxWidth: '260px', marginBottom: '1.5rem' }}>
                    Discover our collection of rare orchids, artisanal pots, and specimen botanicals.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="btn btn-primary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  let imgUrl = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80';
                  try {
                    const parsed = JSON.parse(item.product.images);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                      imgUrl = parsed[0];
                    }
                  } catch {}

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        paddingBottom: '1.25rem',
                        borderBottom: '1px solid var(--color-border-light)',
                      }}
                    >
                      {/* Product Thumbnail */}
                      <div
                        style={{
                          width: '78px',
                          height: '88px',
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                          backgroundColor: 'var(--color-surface-soft)',
                          position: 'relative',
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={imgUrl}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>

                      {/* Product Details */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                            <Link
                              href={`/products/${item.product.slug}`}
                              onClick={closeCart}
                              style={{
                                fontSize: '0.925rem',
                                fontWeight: 600,
                                color: 'var(--color-primary-dark)',
                                lineHeight: 1.3,
                              }}
                            >
                              {item.product.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                              style={{ color: 'var(--color-text-subtle)', padding: '2px' }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          {item.variantName && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>
                              Option: {item.variantName}
                            </span>
                          )}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                          {/* Quantity Controls */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              border: '1px solid var(--color-border)',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: 'var(--color-background)',
                            }}
                          >
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              style={{ padding: '4px 8px', color: 'var(--color-primary-dark)' }}
                            >
                              <Minus size={13} />
                            </button>
                            <span style={{ fontSize: '0.8125rem', fontWeight: 600, minWidth: '24px', textAlign: 'center' }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              style={{ padding: '4px 8px', color: 'var(--color-primary-dark)' }}
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          {/* Price */}
                          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  borderTop: '1px solid var(--color-border-light)',
                  backgroundColor: 'var(--color-surface)',
                }}
              >
                {/* Coupon Code Section */}
                {appliedCoupon ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.6rem 0.85rem',
                      backgroundColor: 'var(--color-accent-light)',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: '1rem',
                      fontSize: '0.8125rem',
                      color: 'var(--color-accent)',
                      fontWeight: 600,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Tag size={14} />
                      <span>Coupon &apos;{appliedCoupon}&apos; applied (-₹{discountAmount})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      style={{ color: 'var(--color-accent)', textDecoration: 'underline', fontSize: '0.75rem' }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '6px', marginBottom: '1rem' }}>
                    <input
                      type="text"
                      placeholder="Coupon Code (try BOTANICAL10)"
                      value={inputCoupon}
                      onChange={(e) => {
                        setInputCoupon(e.target.value);
                        setCouponError(false);
                      }}
                      style={{
                        flex: 1,
                        padding: '0.55rem 0.75rem',
                        fontSize: '0.8125rem',
                        border: `1px solid ${couponError ? 'var(--color-error)' : 'var(--color-border)'}`,
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-background)',
                      }}
                    />
                    <button
                      type="submit"
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '0.55rem 0.9rem', fontSize: '0.75rem' }}
                    >
                      Apply
                    </button>
                  </form>
                )}

                {/* Subtotals breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1rem', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)', fontWeight: 500 }}>
                      <span>Discount</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                    <span>Nursery Delivery</span>
                    <span>{shippingFee === 0 ? <strong style={{ color: 'var(--color-primary)' }}>FREE</strong> : `₹${shippingFee}`}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: 'var(--color-primary-dark)',
                      paddingTop: '6px',
                      borderTop: '1px solid var(--color-border-light)',
                    }}
                  >
                    <span>Estimated Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="btn btn-primary btn-full"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    <span>Proceed to Luxury Checkout</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="btn btn-ghost btn-full"
                    style={{ fontSize: '0.8125rem' }}
                  >
                    View Full Cart Details
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
