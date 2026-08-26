'use client';

import React from 'react';
import Image from 'next/image';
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
  const isWishlisted = isInWishlist(product.id);

  return (
    <div
      className="editorial-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid #E5E7EB',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
        overflow: 'hidden',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '92%',
          backgroundColor: '#F9F8F5',
          overflow: 'hidden',
          borderTopLeftRadius: '16px',
          borderTopRightRadius: '16px',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, cursor: 'default' }}>
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            style={{
              objectFit: 'cover',
            }}
            className="product-card-img"
          />
        </div>

        {/* Top Left Badges */}
        <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', flexDirection: 'column', gap: '5px', zIndex: 2 }}>
          {product.isBestSeller && (
            <span
              style={{
                backgroundColor: '#FFD000',
                color: '#000000',
                fontSize: '0.625rem',
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: '5px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
              }}
            >
              BESTSELLER
            </span>
          )}
          {product.isNewArrival && !product.isBestSeller && (
            <span
              style={{
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                fontSize: '0.625rem',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '5px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              NEW
            </span>
          )}
          {product.discount > 0 && (
            <span
              style={{
                backgroundColor: '#F8ECE7',
                color: '#C86D51',
                fontSize: '0.625rem',
                fontWeight: 700,
                padding: '2px 7px',
                borderRadius: '5px',
              }}
            >
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Floating Rating Pill Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            zIndex: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
            borderRadius: '6px',
            padding: '2px 7px',
            display: 'flex',
            alignItems: 'center',
            gap: '3px',
            fontSize: '0.6875rem',
            fontWeight: 700,
            color: '#181D1A',
          }}
        >
          <Star size={11} fill="#D48B38" color="#D48B38" />
          <span>{product.rating ? product.rating.toFixed(1) : '4.8'}</span>
          <span style={{ color: '#6B7280', fontWeight: 500 }}>| {product.reviewCount}</span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: isWishlisted ? '#C86D51' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isWishlisted ? '#FFFFFF' : '#181D1A',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
            zIndex: 2,
            cursor: 'pointer',
            transition: 'all 200ms ease',
          }}
        >
          <Heart size={15} fill={isWishlisted ? '#FFFFFF' : 'none'} />
        </button>
      </div>

      {/* Card Content Details */}
      <div style={{ padding: '0.85rem 1rem 0.85rem 1rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          {/* Category Tag */}
          <div style={{ marginBottom: '0.2rem' }}>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B7280', fontWeight: 700 }}>
              {product.category?.name || 'Grow Naturals'}
            </span>
          </div>

          {/* Product Title */}
          <h3
            style={{
              fontFamily: 'var(--font-mitshuka), var(--font-serif)',
              fontSize: '0.975rem',
              fontWeight: 700,
              color: '#181D1A',
              lineHeight: 1.25,
              marginBottom: '0.25rem',
            }}
          >
            {product.name}
          </h3>

          {/* Short Description */}
          {product.shortDescription && (
            <p style={{ fontSize: '0.78125rem', color: '#6B7280', lineHeight: 1.35, marginBottom: '0.5rem', fontWeight: 400 }}>
              {product.shortDescription}
            </p>
          )}

          {/* Quick Plant Specs Pill Row */}
          {(product.lightRequirement || product.wateringNeed || product.petFriendly) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '0.65rem' }}>
              {product.lightRequirement && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.625rem',
                    padding: '2px 5px',
                    backgroundColor: '#F3F4F6',
                    borderRadius: '5px',
                    color: '#374151',
                    fontWeight: 500,
                  }}
                >
                  <Sun size={10} color="#D48B38" />
                  {product.lightRequirement}
                </span>
              )}
              {product.wateringNeed && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.625rem',
                    padding: '2px 5px',
                    backgroundColor: '#F3F4F6',
                    borderRadius: '5px',
                    color: '#374151',
                    fontWeight: 500,
                  }}
                >
                  <Droplets size={10} color="#1B4332" />
                  {product.wateringNeed.split(' ')[0]}
                </span>
              )}
              {product.petFriendly && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    fontSize: '0.625rem',
                    padding: '2px 5px',
                    backgroundColor: '#EAF4EE',
                    borderRadius: '5px',
                    color: '#1B4332',
                    fontWeight: 600,
                  }}
                >
                  <Shield size={10} /> Pet Safe
                </span>
              )}
            </div>
          )}
        </div>

        {/* Price & Action Button Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.55rem', borderTop: '1px solid #F3F4F6', gap: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0D2818' }}>
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span style={{ fontSize: '0.78125rem', color: '#9CA3AF', textDecoration: 'line-through' }}>
                ₹{product.mrp}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            style={{
              backgroundColor: '#1B4332',
              color: '#FFFFFF',
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.75rem',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              boxShadow: '0 3px 10px rgba(27, 67, 50, 0.18)',
              transition: 'all 200ms ease',
              whiteSpace: 'nowrap',
            }}
            className="card-cta-btn"
          >
            <Plus size={13} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
};
