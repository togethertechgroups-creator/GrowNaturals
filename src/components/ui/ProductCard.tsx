'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Sun, Droplets, Shield, Plus, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'];
  }

  const primaryImage = images[0] || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80';
  const secondaryImage = images[1] || primaryImage;
  const isWishlisted = isInWishlist(product.id);

  return (
    <div
      className="editorial-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      {/* Image Container with Hover Zoom */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '115%', // 4:5 editorial aspect ratio
          backgroundColor: 'var(--color-surface-soft)',
          overflow: 'hidden',
        }}
      >
        <Link href={`/products/${product.slug}`} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="product-card-img"
          />
        </Link>

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px', zIndex: 2 }}>
          {product.isBestSeller && (
            <span className="badge badge-gold" style={{ fontSize: '0.6875rem' }}>
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="badge badge-primary" style={{ fontSize: '0.6875rem' }}>
              New Arrival
            </span>
          )}
          {product.discount > 0 && (
            <span className="badge badge-accent" style={{ fontSize: '0.6875rem' }}>
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: isWishlisted ? 'var(--color-accent)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isWishlisted ? '#FFFFFF' : 'var(--color-primary-dark)',
            boxShadow: 'var(--shadow-subtle)',
            zIndex: 2,
            transition: 'all var(--transition-fast)',
          }}
        >
          <Heart size={16} fill={isWishlisted ? '#FFFFFF' : 'none'} />
        </button>

        {/* Quick Add Overlay on bottom of image */}
        <div
          className="quick-add-overlay"
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            right: '10px',
            zIndex: 2,
          }}
        >
          <button
            onClick={() => addToCart(product, 1)}
            className="btn btn-primary btn-sm btn-full"
            style={{
              boxShadow: 'var(--shadow-card)',
              gap: '6px',
              fontSize: '0.78125rem',
            }}
          >
            <Plus size={14} />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Card Content Details */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          {/* Category / Subcategory & Rating */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              {product.category?.name || 'Grow Naturals'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--color-accent-gold)', fontSize: '0.75rem', fontWeight: 600 }}>
              <Star size={12} fill="var(--color-accent-gold)" />
              <span>{product.rating.toFixed(1)}</span>
              <span style={{ color: 'var(--color-text-subtle)', fontWeight: 400 }}>({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <Link href={`/products/${product.slug}`}>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                fontWeight: 600,
                color: 'var(--color-primary-dark)',
                lineHeight: 1.35,
                marginBottom: '0.4rem',
              }}
            >
              {product.name}
            </h3>
          </Link>

          {/* Short Description */}
          {product.shortDescription && (
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', lineHeight: 1.4, marginBottom: '0.75rem' }}>
              {product.shortDescription}
            </p>
          )}

          {/* Quick Plant Specs Pill Row */}
          {(product.lightRequirement || product.wateringNeed || product.petFriendly) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '0.85rem' }}>
              {product.lightRequirement && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.6875rem',
                    padding: '2px 6px',
                    backgroundColor: 'var(--color-surface-soft)',
                    borderRadius: 'var(--radius-xs)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <Sun size={11} color="var(--color-accent-gold)" />
                  {product.lightRequirement}
                </span>
              )}
              {product.wateringNeed && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.6875rem',
                    padding: '2px 6px',
                    backgroundColor: 'var(--color-surface-soft)',
                    borderRadius: 'var(--radius-xs)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <Droplets size={11} color="var(--color-primary-light)" />
                  {product.wateringNeed.split(' ')[0]}
                </span>
              )}
              {product.petFriendly && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.6875rem',
                    padding: '2px 6px',
                    backgroundColor: 'var(--color-primary-subtle)',
                    borderRadius: 'var(--radius-xs)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Shield size={11} /> Pet Safe
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border-light)' }}>
          <span style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
            ₹{product.price}
          </span>
          {product.mrp > product.price && (
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-subtle)', textDecoration: 'line-through' }}>
              ₹{product.mrp}
            </span>
          )}
          {product.discount > 0 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--color-accent)', fontWeight: 600 }}>
              Save ₹{product.mrp - product.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
