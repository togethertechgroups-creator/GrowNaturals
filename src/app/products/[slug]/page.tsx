'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  Sun,
  Droplets,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Stethoscope,
  Star,
  Check,
  ChevronRight,
  Share2,
  Award,
  Gift,
  Zap,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { ProductCard } from '@/components/ui/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedPlanter, setSelectedPlanter] = useState<string>('Krish');
  const [selectedColor, setSelectedColor] = useState<string>('Ivory');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState('');
  const [pinStatus, setPinStatus] = useState<string | null>(null);
  const [isGift, setIsGift] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'care' | 'specs' | 'shipping'>('description');
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart, openCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
          setRelatedProducts(data.relatedProducts || []);
          if (data.product.variants && data.product.variants.length > 0) {
            setSelectedVariant(data.product.variants[0]);
          }
        }
      } catch (e) {
        console.error('Failed to load product:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (isLoading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAF8F5' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }} />
          <p style={{ color: '#0D2818', fontFamily: "var(--font-serif), 'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 600 }}>
            Nurturing Botanical Details...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '6rem 1rem', textAlign: 'center', backgroundColor: '#FAF8F5', minHeight: '70vh' }}>
        <h2 style={{ fontFamily: "var(--font-serif), 'Playfair Display', serif", fontSize: '2rem', color: '#0D2818' }}>
          Botanical Specimen Not Found
        </h2>
        <p style={{ color: '#64748B', marginTop: '0.5rem' }}>The requested plant or planter could not be located in our nursery catalog.</p>
        <Link href="/products" className="btn btn-primary btn-sm" style={{ marginTop: '1.5rem', borderRadius: '999px', padding: '0.75rem 1.75rem' }}>
          Return to Catalog
        </Link>
      </div>
    );
  }

  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80'];
  }

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentMrp = selectedVariant ? selectedVariant.mrp : product.mrp;
  const currentDiscount = currentMrp > currentPrice ? Math.round(((currentMrp - currentPrice) / currentMrp) * 100) : product.discount;
  const isWishlisted = isInWishlist(product.id);

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinCode || pinCode.length < 6) {
      setPinStatus('Please enter a valid 6-digit PIN code');
      return;
    }
    setPinStatus('✓ Express Nursery Delivery available (Delivered in 2-4 days)');
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, quantity, selectedVariant);
      openCart();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Discover ${product.name} at Grow Naturals`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'info');
    }
  };

  // Professional SVG Vector Planter Icons
  const planterOptions = [
    {
      name: 'GroPot',
      price: 599,
      icon: (color: string) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7h14l-1.5 11a2 2 0 0 1-2 1.8H8.5a2 2 0 0 1-2-1.8L5 7z" />
          <path d="M3 7h18" />
          <path d="M7 7V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V7" />
        </svg>
      ),
    },
    {
      name: 'Krish',
      price: 699,
      isPopular: true,
      icon: (color: string) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 10h12l-1.2 9.5a2 2 0 0 1-2 1.7H9.2a2 2 0 0 1-2-1.7L6 10z" />
          <path d="M4 10h16" />
          <path d="M12 10V4" />
          <path d="M12 5a3 3 0 0 1 3 3" />
          <path d="M12 7a3 3 0 0 0-3 3" />
        </svg>
      ),
    },
    {
      name: 'Aurelius',
      price: 1099,
      icon: (color: string) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16v3H4z" />
          <path d="M6 7v10" />
          <path d="M10 7v10" />
          <path d="M14 7v10" />
          <path d="M18 7v10" />
          <path d="M3 17h18v3H3z" />
        </svg>
      ),
    },
    {
      name: 'Prism',
      price: 1099,
      icon: (color: string) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7.5 5.5-2.8 11.5H7.3L4.5 8.5 12 3z" />
          <path d="M12 3v17" />
          <path d="M4.5 8.5h15" />
        </svg>
      ),
    },
    {
      name: 'Grail',
      price: 999,
      icon: (color: string) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 4h14s-1 7.5-7 7.5S5 4 5 4z" />
          <path d="M12 11.5v6.5" />
          <path d="M7.5 20h9v-2h-9v2z" />
        </svg>
      ),
    },
  ];

  const colorOptions = [
    { name: 'Ivory', hex: '#FAF7F2' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Red', hex: '#E11D48' },
    { name: 'Yellow', hex: '#FACC15' },
    { name: 'Green', hex: '#22C55E' },
    { name: 'Terracotta', hex: '#C86D51' },
  ];

  return (
    <div style={{ backgroundColor: '#FAF8F5', padding: '1.25rem 0 5rem 0', fontFamily: 'var(--font-sans)' }}>
      <div className="container">
        
        {/* 1. CLEAN BREADCRUMB NAVIGATION */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: '#64748B', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <Link href="/" style={{ textDecoration: 'none', color: '#64748B' }}>Home</Link>
          <span>/</span>
          <Link href="/products" style={{ textDecoration: 'none', color: '#64748B' }}>Plants</Link>
          <span>/</span>
          <span style={{ color: '#0D2818', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* 2. MAIN 2-COLUMN PROFESSIONAL LAYOUT */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 'clamp(1.5rem, 3.5vw, 3.5rem)',
            alignItems: 'flex-start',
            marginBottom: '4rem',
          }}
        >
          {/* LEFT COLUMN: VERTICAL THUMBNAIL STRIP + SMALLER MAIN IMAGE STAGE */}
          <div style={{ display: 'flex', flexWrap: 'wrap-reverse', gap: '14px', alignItems: 'flex-start' }}>
            
            {/* Vertical Thumbnails Column */}
            {images.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  maxHeight: '480px',
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                  flexShrink: 0,
                }}
              >
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    style={{
                      position: 'relative',
                      width: '64px',
                      height: '64px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: selectedImageIndex === idx ? '2px solid #1B4332' : '1px solid #E2E8F0',
                      flexShrink: 0,
                      opacity: selectedImageIndex === idx ? 1 : 0.7,
                      transition: 'all 150ms ease',
                      cursor: 'pointer',
                      boxShadow: selectedImageIndex === idx ? '0 2px 8px rgba(27, 67, 50, 0.25)' : 'none',
                    }}
                  >
                    <Image src={img} alt={`${product.name} thumbnail ${idx + 1}`} fill sizes="64px" style={{ objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}

            {/* Main Stage Image Frame */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '460px',
                aspectRatio: '1 / 1.05',
                backgroundColor: '#F5F2EC',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #EAE6DF',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
              }}
            >
              <Image
                src={images[selectedImageIndex] || images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 460px"
                style={{ objectFit: 'cover' }}
              />
            </div>

          </div>

          {/* RIGHT COLUMN: PROFESSIONAL PURCHASING CONTROLS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            {/* Header Proof Bar: Star Rating + Reviews + Happy Customers */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.825rem', color: '#1B4332', fontWeight: 600 }}>
              <Star size={15} fill="#15803D" color="#15803D" />
              <span>{product.rating.toFixed(1)}</span>
              <span style={{ color: '#64748B' }}>({product.reviewCount} reviews)</span>
              <span style={{ color: '#CBD5E1' }}>|</span>
              <span style={{ color: '#15803D', fontWeight: 700 }}>1 Crore + Happy Customers</span>
            </div>

            {/* Product Title */}
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.8rem, 2.5vw, 2.3rem)',
                  color: '#0D2818',
                  fontWeight: 900,
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {product.name}
              </h1>
              <p style={{ fontSize: '0.925rem', color: '#64748B', margin: '0.35rem 0 0 0', fontWeight: 500 }}>
                {product.shortDescription || 'Long-lasting, air-purifying indoor botanical plant specimen'}
              </p>
            </div>

            {/* Pricing Section */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span style={{ fontSize: '1.85rem', fontWeight: 900, color: '#15803D', fontFamily: 'var(--font-sans)' }}>
                ₹{currentPrice.toLocaleString('en-IN')}
              </span>
              {currentMrp > currentPrice && (
                <span style={{ fontSize: '1.05rem', color: '#94A3B8', textDecoration: 'line-through' }}>
                  ₹{currentMrp.toLocaleString('en-IN')}
                </span>
              )}
              <span style={{ fontSize: '0.725rem', color: '#64748B' }}>Inclusive of all taxes</span>
            </div>

            {/* Select Plant Size */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0D2818', fontFamily: "var(--font-serif), 'Playfair Display', serif" }}>
                  Select Plant Size
                </span>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: '#1B4332', fontSize: '0.78rem', textDecoration: 'underline', cursor: 'pointer', fontWeight: 600 }}
                >
                  Size Guide
                </button>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {(product.variants && product.variants.length > 0
                  ? product.variants
                  : [
                      { id: 'm', name: 'Medium', price: currentPrice, mrp: currentMrp, sku: 'M-01', stock: 10 },
                      { id: 'l', name: 'Large', price: currentPrice + 400, mrp: currentMrp + 400, sku: 'L-01', stock: 10 },
                    ]
                ).map((v) => {
                  const isSelected = selectedVariant?.id === v.id || (!selectedVariant && v.name === 'Medium');
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v as any)}
                      style={{
                        padding: '0.65rem 1.6rem',
                        borderRadius: '8px',
                        border: isSelected ? '1.5px solid #15803D' : '1px solid #CBD5E1',
                        backgroundColor: isSelected ? '#15803D' : '#FFFFFF',
                        color: isSelected ? '#FFFFFF' : '#0D2818',
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {v.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select Planter Cards Grid */}
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#0D2818', fontFamily: "var(--font-serif), 'Playfair Display', serif", marginBottom: '0.5rem' }}>
                Select Planter
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '8px' }}>
                {planterOptions.map((p) => {
                  const isSelected = selectedPlanter === p.name;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setSelectedPlanter(p.name)}
                      style={{
                        position: 'relative',
                        padding: '0.65rem 0.5rem',
                        borderRadius: '8px',
                        border: isSelected ? '1.5px solid #15803D' : '1px solid #CBD5E1',
                        backgroundColor: isSelected ? '#15803D' : '#FFFFFF',
                        color: isSelected ? '#FFFFFF' : '#0D2818',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {p.isPopular && (
                        <div style={{ position: 'absolute', top: '-6px', right: '-4px', backgroundColor: '#E11D48', color: '#FFFFFF', borderRadius: '50%', width: '14px', height: '14px', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          ♥
                        </div>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px' }}>
                        {p.icon(isSelected ? '#FFFFFF' : '#15803D')}
                      </div>
                      <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700 }}>{p.name}</span>
                      <span style={{ display: 'block', fontSize: '0.675rem', opacity: 0.9 }}>₹{p.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Swatches */}
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0D2818', display: 'block', marginBottom: '0.4rem' }}>
                Color – <strong>{selectedColor}</strong>
              </span>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                {colorOptions.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: c.hex,
                      border: selectedColor === c.name ? '2px solid #15803D' : '1px solid #CBD5E1',
                      cursor: 'pointer',
                      outline: selectedColor === c.name ? '2px solid #15803D' : 'none',
                      outlineOffset: '2px',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* PIN Code Delivery Checker Box */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#0D2818', marginBottom: '0.4rem' }}>
                Delivery Estimate
              </span>
              <form onSubmit={handlePinCheck} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="Enter PIN code"
                  style={{
                    flex: 1,
                    padding: '0.45rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.85rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'transparent',
                    color: '#15803D',
                    border: 'none',
                    fontSize: '0.825rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Check
                </button>
              </form>
              {pinStatus && (
                <p style={{ fontSize: '0.75rem', color: pinStatus.includes('✓') ? '#15803D' : '#E11D48', margin: '0.35rem 0 0 0', fontWeight: 600 }}>
                  {pinStatus}
                </p>
              )}
            </div>

            {/* Gift Option Checkbox */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: '#475569', cursor: 'pointer', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={isGift}
                onChange={(e) => setIsGift(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: '#15803D' }}
              />
              <span>Make this a gift · Add a hand-written note free</span>
            </label>

            {/* DUAL ACTION BUTTON BAR (ADD TO CART + BUY IT NOW) */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              
              {/* Stepper */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #CBD5E1',
                  borderRadius: '6px',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ padding: '0.55rem 0.75rem', color: '#0D2818', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontSize: '0.875rem', fontWeight: 800, minWidth: '24px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ padding: '0.55rem 0.75rem', color: '#0D2818', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* ADD TO CART */}
              <button
                type="button"
                onClick={() => addToCart(product, quantity, selectedVariant)}
                style={{
                  flex: 1,
                  backgroundColor: '#15803D',
                  color: '#FFFFFF',
                  padding: '0.65rem 1rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  boxShadow: '0 4px 12px rgba(21, 128, 61, 0.3)',
                  transition: 'all 150ms ease',
                }}
              >
                ADD TO CART
              </button>

              {/* BUY IT NOW */}
              <button
                type="button"
                onClick={handleBuyNow}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  color: '#15803D',
                  padding: '0.65rem 1rem',
                  borderRadius: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  border: '1.5px solid #15803D',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  transition: 'all 150ms ease',
                }}
              >
                BUY IT NOW
              </button>

              {/* Wishlist */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to Wishlist"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '6px',
                  border: '1px solid #CBD5E1',
                  backgroundColor: isWishlisted ? '#F8ECE7' : '#FFFFFF',
                  color: isWishlisted ? '#C86D51' : '#0D2818',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Heart size={18} fill={isWishlisted ? '#C86D51' : 'none'} />
              </button>
            </div>

            {/* Live Nursery Offer Banner */}
            <div
              style={{
                background: 'linear-gradient(90deg, #0D2818 0%, #15803D 100%)',
                color: '#FFFFFF',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
              }}
            >
              <div>
                <strong style={{ display: 'block', color: '#F4A261' }}>🌿 Special Nursery Offer</strong>
                <span style={{ fontSize: '0.725rem', opacity: 0.9 }}>Get instant ₹500 OFF when your cart reaches ₹2,500</span>
              </div>
              <span style={{ backgroundColor: '#F4A261', color: '#0D2818', padding: '2px 8px', borderRadius: '4px', fontSize: '0.675rem', fontWeight: 800 }}>
                ₹500 OFF
              </span>
            </div>

          </div>
        </div>

        {/* 3. EDITORIAL "ABOUT THE PRODUCT" & STEP-BY-STEP CARE SECTION (Replica of User Screenshot) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            border: '1px solid #EFECE5',
            padding: 'clamp(1.5rem, 4vw, 3.5rem)',
            marginBottom: '4.5rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center',
              marginBottom: '3rem',
            }}
          >
            {/* Left Image Column */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4 / 4.2',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid #EAE6DF',
                boxShadow: '0 12px 32px rgba(13, 40, 24, 0.08)',
              }}
            >
              <Image
                src={images[1] || images[0]}
                alt={`About ${product.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Right Narrative & Care Steps Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* About Section */}
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                    fontSize: '1.65rem',
                    color: '#0D2818',
                    fontWeight: 800,
                    marginBottom: '0.75rem',
                  }}
                >
                  About The Product
                </h2>
                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.7, margin: '0 0 1rem 0' }}>
                  {product.description ||
                    `${product.name} is a majestic botanical specimen nurtured under expert horticultural supervision. Designed to bring vibrant foliage and natural air purification to modern architectural interiors.`}
                </p>
                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.7, margin: 0 }}>
                  Every plant from Grow Naturals undergoes rigorous acclimatization before packaging, ensuring seamless transition to your living sanctuary.
                </p>
              </div>

              {/* How to Care Step-by-Step Guide */}
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-serif), 'Playfair Display', Georgia, serif",
                    fontSize: '1.35rem',
                    color: '#0D2818',
                    fontWeight: 800,
                    marginBottom: '1rem',
                  }}
                >
                  How to care for {product.name}?
                </h3>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                    <span style={{ color: '#15803D', fontWeight: 800, fontSize: '1.1rem' }}>•</span>
                    <div>
                      <strong style={{ color: '#0D2818' }}>Set Up the Pot:</strong> Fill your nursery pot with well-drained organic potting mix. Grow Naturals Aroid Substrate blend works exceptionally well here.
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                    <span style={{ color: '#15803D', fontWeight: 800, fontSize: '1.1rem' }}>•</span>
                    <div>
                      <strong style={{ color: '#0D2818' }}>Positioning & Lighting:</strong> Place in bright indirect sunlight. Rotate the pot 90 degrees every month to ensure balanced canopy symmetry.
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                    <span style={{ color: '#15803D', fontWeight: 800, fontSize: '1.1rem' }}>•</span>
                    <div>
                      <strong style={{ color: '#0D2818' }}>Hydration & Moisten:</strong> Water gently when top 2 inches of potting medium feel dry to the touch. Avoid overwatering or standing stagnant water.
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                    <span style={{ color: '#15803D', fontWeight: 800, fontSize: '1.1rem' }}>•</span>
                    <div>
                      <strong style={{ color: '#0D2818' }}>Sunlight & Ongoing Care:</strong> Maintain consistent warmth and humidity. Wipe foliage periodically with a soft damp cloth to maximize natural leaf gloss.
                    </div>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* 30-Day Guaranteed Replacement Banner */}
          <div
            style={{
              backgroundColor: '#ECFDF5',
              border: '1.5px solid #A7F3D0',
              borderRadius: '20px',
              padding: '1.25rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: '#15803D',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(21, 128, 61, 0.3)',
                }}
              >
                <ShieldCheck size={26} />
              </div>

              <div>
                <h4 style={{ fontSize: '1.1rem', color: '#064E3B', margin: 0, fontWeight: 900, fontFamily: "var(--font-serif), 'Playfair Display', serif" }}>
                  30 Days Guaranteed Replacement of Damaged Specimen
                </h4>
                <p style={{ fontSize: '0.825rem', color: '#047857', margin: '0.2rem 0 0 0', fontWeight: 500 }}>
                  If your plant arrives stressed or damaged during transit, receive 100% complimentary nursery replacement.
                </p>
              </div>
            </div>

            <span
              style={{
                backgroundColor: '#15803D',
                color: '#FFFFFF',
                padding: '0.5rem 1.25rem',
                borderRadius: '999px',
                fontSize: '0.8rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
              }}
            >
              100% COVERED
            </span>
          </div>
        </div>

        {/* 4. HARMONIOUS PAIRINGS */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-serif), 'Playfair Display', serif", fontSize: '1.5rem', color: '#0D2818', marginBottom: '1.25rem', fontWeight: 800 }}>
              You May Also Admire
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: '1.5rem' }}>
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
