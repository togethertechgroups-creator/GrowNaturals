'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sun, Droplets, Shield, Plus, ArrowUpRight, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { SmoothImage } from '@/components/ui/SmoothImage';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  disableRouting?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  priority = false,
  disableRouting = false,
}) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [imgError, setImgError] = React.useState(false);

  let images: string[] = [];
  try {
    images = JSON.parse(product.images);
  } catch {
    images = ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'];
  }

  const primaryImage = images[0] || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80';
  const isWishlisted = isInWishlist(product.id);

  // Formatted price strings in Indian Rupees (₹)
  const formattedPrice = `₹${product.price.toLocaleString('en-IN')}`;
  const formattedMrp = product.mrp ? `₹${product.mrp.toLocaleString('en-IN')}` : null;

  return (
    <div
      className="editorial-card group"
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: '26px',
        border: '1px solid #E6EADF',
        boxShadow: '0 8px 24px rgba(13, 40, 24, 0.05)',
        padding: '8px',
        overflow: 'hidden',
        transition: 'all 350ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* 1. TOP SAGE GREEN IMAGE CONTAINER */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '84%',
          backgroundColor: '#BCCE9D',
          backgroundImage: 'radial-gradient(circle at center, #C8DCA7 0%, #B4C894 100%)',
          borderRadius: '20px',
          overflow: 'hidden',
        }}
      >
        {/* Product Image Link */}
        {imgError ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #0D2818 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#EAF4EE',
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>🌱</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.02em', lineHeight: 1.25 }}>
              {product.name}
            </span>
          </div>
        ) : disableRouting ? (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              cursor: 'default',
            }}
          >
            <SmoothImage
              src={primaryImage}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              style={{
                objectFit: 'cover',
              }}
              className="product-card-img group-hover:scale-105"
            />
          </div>
        ) : (
          <Link href={`/products/${product.slug}`} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, cursor: 'pointer' }}>
            <SmoothImage
              src={primaryImage}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              style={{
                objectFit: 'cover',
              }}
              className="product-card-img group-hover:scale-105"
            />
          </Link>
        )}

        {/* Top-Right Cutout Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 4,
            backgroundColor: '#FFFFFF',
            borderBottomLeftRadius: '16px',
            padding: '0.45rem 0.75rem',
            color: isWishlisted ? '#C86D51' : '#1A2E12',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '-2px 2px 8px rgba(0, 0, 0, 0.05)',
            transition: 'all 200ms ease',
          }}
        >
          <Heart size={17} fill={isWishlisted ? '#C86D51' : 'none'} color={isWishlisted ? '#C86D51' : '#1A2E12'} />
        </button>

        {/* Floating Price Badge */}
        <div
          style={{
            position: 'absolute',
            top: '42px',
            right: '8px',
            zIndex: 3,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(8px)',
            color: '#1A2E12',
            fontSize: '0.8125rem',
            fontWeight: 800,
            fontFamily: 'var(--font-sans)',
            padding: '0.25rem 0.65rem',
            borderRadius: '999px',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            letterSpacing: '-0.02em',
          }}
        >
          {formattedPrice}
        </div>

        {/* Top-Left Badges */}
        <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 3 }}>
          {product.isBestSeller && (
            <span
              style={{
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                fontSize: '0.58rem',
                fontWeight: 800,
                padding: '3px 7px',
                borderRadius: '999px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              BESTSELLER
            </span>
          )}
          {product.isNewArrival && !product.isBestSeller && (
            <span
              style={{
                backgroundColor: '#C86D51',
                color: '#FFFFFF',
                fontSize: '0.58rem',
                fontWeight: 800,
                padding: '3px 7px',
                borderRadius: '999px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              NEW
            </span>
          )}
        </div>

        {/* Bottom Curved Banner on Image */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 3,
            backgroundColor: '#5F7A39',
            color: '#EBF3DF',
            fontSize: '0.625rem',
            fontWeight: 600,
            padding: '0.35rem 0.4rem',
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          <span>Free Delivery on orders above ₹999</span>
        </div>
      </div>

      {/* 2. BOTTOM CONTENT SECTION */}
      <div style={{ padding: '0.75rem 0.4rem 0.25rem 0.4rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', backgroundColor: '#FFFFFF' }}>
        <div>
          {/* Title Row */}
          <div style={{ marginBottom: '0.45rem' }}>
            {disableRouting ? (
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: '#181D1A',
                  lineHeight: 1.25,
                  margin: 0,
                  letterSpacing: '-0.01em',
                }}
              >
                {product.name}
              </h3>
            ) : (
              <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#181D1A',
                    lineHeight: 1.25,
                    margin: 0,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {product.name}
                </h3>
              </Link>
            )}
          </div>

          {/* Card A Attribute Pills Row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
            {product.lightRequirement && (
              <span
                style={{
                  fontSize: '0.6875rem',
                  padding: '3px 10px',
                  backgroundColor: '#E3E8D8',
                  borderRadius: '999px',
                  color: '#425032',
                  fontWeight: 600,
                }}
              >
                {product.lightRequirement}
              </span>
            )}
            {product.wateringNeed && (
              <span
                style={{
                  fontSize: '0.6875rem',
                  padding: '3px 10px',
                  backgroundColor: '#E3E8D8',
                  borderRadius: '999px',
                  color: '#425032',
                  fontWeight: 600,
                }}
              >
                {product.wateringNeed.split(' ')[0]}
              </span>
            )}
            {product.petFriendly ? (
              <span
                style={{
                  fontSize: '0.6875rem',
                  padding: '3px 10px',
                  backgroundColor: '#E3E8D8',
                  borderRadius: '999px',
                  color: '#425032',
                  fontWeight: 600,
                }}
              >
                Pet Safe
              </span>
            ) : (
              <span
                style={{
                  fontSize: '0.6875rem',
                  padding: '3px 10px',
                  backgroundColor: '#E3E8D8',
                  borderRadius: '999px',
                  color: '#425032',
                  fontWeight: 600,
                }}
              >
                Nursery Grade
              </span>
            )}
          </div>
        </div>

        {/* Price Display & Add to Cart Button Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid #F0F3EC', gap: '0.5rem' }}>
          {/* Price display in Indian Rupees (₹) */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#788569', fontWeight: 700 }}>
              AMOUNT
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1A2E12', fontFamily: 'var(--font-sans)' }}>
                {formattedPrice}
              </span>
              {formattedMrp && product.mrp > product.price && (
                <span style={{ fontSize: '0.78125rem', color: '#9CA3AF', textDecoration: 'line-through' }}>
                  {formattedMrp}
                </span>
              )}
            </div>
          </div>

          {/* Prominent Add to Cart Button */}
          <button
            onClick={() => addToCart(product, 1)}
            style={{
              backgroundColor: '#1B4332',
              color: '#FFFFFF',
              padding: '0.6rem 1.15rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.8125rem',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              boxShadow: '0 4px 14px rgba(27, 67, 50, 0.22)',
              transition: 'all 200ms ease',
              whiteSpace: 'nowrap',
            }}
            className="card-cta-btn hover:bg-[#2D6A4F] transform active:scale-95"
          >
            <span>Add to Cart</span>
            <Plus size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
