'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  Tag,
  RotateCcw,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    total,
    itemCount,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const ok = applyCoupon(inputCoupon);
    if (!ok) setCouponError(true);
    else {
      setCouponError(false);
      setInputCoupon('');
    }
  };

  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '75vh', backgroundColor: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '420px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-surface-soft)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-subtle)', marginBottom: '1.5rem' }}>
            <ShoppingBag size={36} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
            Your Botanical Bag is Empty
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
            Bring nature into your sanctuary. Discover our collection of blooming orchids, sculptural plants, and artisan planters.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/products" className="btn btn-primary btn-lg" style={{ gap: '8px' }}>
              <span>Explore Collection</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/quiz" className="btn btn-secondary btn-lg">
              <span>Take Plant Quiz</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2rem, 4vw, 4rem) 0' }}>
      <div className="container">
        
        {/* Cart Title */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Your Sanctuary Bag
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
            Botanical Bag ({itemCount} Item{itemCount > 1 ? 's' : ''})
          </h1>
        </div>

        {/* Free Shipping Alert Bar */}
        <div
          style={{
            padding: '1rem 1.5rem',
            backgroundColor: subtotal >= freeShippingThreshold ? '#F0F9F4' : 'var(--color-surface)',
            border: `1px solid ${subtotal >= freeShippingThreshold ? '#B7E4C7' : 'var(--color-border)'}`,
            borderRadius: 'var(--radius-md)',
            marginBottom: '2.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
              <Truck size={18} color={subtotal >= freeShippingThreshold ? 'var(--color-primary)' : 'var(--color-accent)'} />
              {subtotal >= freeShippingThreshold ? (
                <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                  ✓ Unlocked: Complimentary White-Glove Nursery Delivery!
                </span>
              ) : (
                <span style={{ color: 'var(--color-text-primary)' }}>
                  Add <strong>₹{amountNeeded}</strong> more to qualify for Complimentary Delivery
                </span>
              )}
            </div>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
              Threshold: ₹{freeShippingThreshold}
            </span>
          </div>

          <div style={{ height: '6px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${progressPercent}%`,
                backgroundColor: subtotal >= freeShippingThreshold ? 'var(--color-primary)' : 'var(--color-accent)',
                transition: 'width 0.4s ease',
              }}
            />
          </div>
        </div>

        {/* 2-Column Cart Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem', alignItems: 'flex-start' }}>
          
          {/* Left Column: Cart Items Table */}
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                Specimen
              </span>
              <button
                onClick={clearCart}
                style={{ fontSize: '0.8125rem', color: 'var(--color-error)', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={13} />
                <span>Clear Bag</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {items.map((item) => {
                let imgUrl = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=300&q=80';
                try {
                  const parsed = JSON.parse(item.product.images);
                  if (Array.isArray(parsed) && parsed.length > 0) imgUrl = parsed[0];
                } catch {}

                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      paddingBottom: '1.75rem',
                      borderBottom: '1px solid var(--color-border-light)',
                    }}
                  >
                    <div style={{ position: 'relative', width: '100px', height: '115px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', backgroundColor: 'var(--color-surface-soft)', flexShrink: 0 }}>
                      <Image src={imgUrl} alt={item.product.name} fill sizes="100px" style={{ objectFit: 'cover' }} />
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                          <Link href={`/products/${item.product.slug}`} style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--color-primary-dark)', fontWeight: 600 }}>
                            {item.product.name}
                          </Link>
                          <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--color-text-subtle)', padding: '4px' }}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {item.variantName && (
                          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>
                            Option: {item.variantName}
                          </span>
                        )}
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', display: 'block', marginTop: '4px' }}>
                          ₹{item.price} each
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-background)' }}>
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '6px 10px', color: 'var(--color-primary-dark)' }}>
                            <Minus size={14} />
                          </button>
                          <span style={{ fontSize: '0.9rem', fontWeight: 600, minWidth: '28px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '6px 10px', color: 'var(--color-primary-dark)' }}>
                            <Plus size={14} />
                          </button>
                        </div>

                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Order Summary & Coupon & Checkout */}
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', marginBottom: '1.5rem' }}>
              Order Summary
            </h3>

            {/* Coupon Box */}
            {appliedCoupon ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', backgroundColor: 'var(--color-accent-light)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Tag size={15} />
                  <span>Coupon &apos;{appliedCoupon}&apos; Active</span>
                </div>
                <button onClick={removeCoupon} style={{ color: 'var(--color-accent)', textDecoration: 'underline', fontSize: '0.8125rem' }}>
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
                <input
                  type="text"
                  placeholder="Coupon Code (e.g. BOTANICAL10)"
                  value={inputCoupon}
                  onChange={(e) => {
                    setInputCoupon(e.target.value);
                    setCouponError(false);
                  }}
                  style={{
                    flex: 1,
                    padding: '0.65rem 0.85rem',
                    fontSize: '0.85rem',
                    border: `1px solid ${couponError ? 'var(--color-error)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-background)',
                  }}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Apply
                </button>
              </form>
            )}

            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1.25rem', fontSize: '0.925rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Bag Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)', fontWeight: 600 }}>
                  <span>Privilege Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>White-Glove Nursery Delivery</span>
                <span>{shippingFee === 0 ? <strong style={{ color: 'var(--color-primary)' }}>FREE</strong> : `₹${shippingFee}`}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
              <span style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>Total Investment</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                ₹{total}
              </span>
            </div>

            <Link href="/checkout" className="btn btn-primary btn-full btn-lg" style={{ gap: '8px', marginBottom: '1rem' }}>
              <span>Proceed to Luxury Checkout</span>
              <ArrowRight size={18} />
            </Link>

            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'center', margin: 0 }}>
              🔒 256-Bit Encrypted Razorpay Checkout • 14-Day Plant Health Guarantee
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
