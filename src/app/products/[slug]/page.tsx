'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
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
  Layers,
  ChevronRight,
  Share2,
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
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'care' | 'specs' | 'shipping'>('description');
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart } = useCart();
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
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }} />
          <p style={{ color: 'var(--color-primary-dark)', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
            Nurturing Botanical Details...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-primary-dark)' }}>
          Botanical Specimen Not Found
        </h2>
        <Link href="/products" className="btn btn-primary btn-sm" style={{ marginTop: '1.5rem' }}>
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

  return (
    <div style={{ backgroundColor: 'var(--color-background)', padding: 'clamp(1.5rem, 3vw, 3rem) 0 5rem 0' }}>
      <div className="container">
        
        {/* Breadcrumb Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <Link href="/">Home</Link>
          <ChevronRight size={12} />
          <Link href="/products">Botanicals</Link>
          {product.category && (
            <>
              <ChevronRight size={12} />
              <Link href={`/category/${product.category.slug}`}>{product.category.name}</Link>
            </>
          )}
          <ChevronRight size={12} />
          <span style={{ color: 'var(--color-primary-dark)', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Main Product Presentation (2-Col Editorial Layout) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'clamp(2rem, 5vw, 4.5rem)', alignItems: 'flex-start', marginBottom: '5rem' }}>
          
          {/* Left Column: Image Gallery */}
          <div>
            {/* Main Stage Image */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                paddingTop: '115%', // 4:5 editorial aspect ratio
                backgroundColor: 'var(--color-surface-soft)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
                marginBottom: '1rem',
              }}
            >
              <Image
                src={images[selectedImageIndex] || images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />

              {/* Badges on main image */}
              <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {product.isBestSeller && <span className="badge badge-gold">Best Seller</span>}
                {currentDiscount > 0 && <span className="badge badge-accent">{currentDiscount}% OFF</span>}
              </div>
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    style={{
                      position: 'relative',
                      width: '80px',
                      height: '80px',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      border: `2px solid ${selectedImageIndex === idx ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      flexShrink: 0,
                      opacity: selectedImageIndex === idx ? 1 : 0.7,
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <Image src={img} alt={`${product.name} view ${idx + 1}`} fill sizes="80px" style={{ objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Narrative, Specs & Purchase Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Category / Subcategory & SKU */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', fontWeight: 600 }}>
                {product.category?.name} {product.subcategory ? `• ${product.subcategory.name}` : ''}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-subtle)' }}>
                SKU: {selectedVariant ? selectedVariant.sku : product.sku}
              </span>
            </div>

            {/* Title & Ratings */}
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'var(--font-size-h1)',
                  color: 'var(--color-primary-dark)',
                  lineHeight: 1.2,
                  marginBottom: '0.5rem',
                }}
              >
                {product.name}
              </h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-accent-gold)', fontSize: '0.875rem', fontWeight: 600 }}>
                  <Star size={16} fill="var(--color-accent-gold)" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>
                  ({product.reviewCount} Connoisseur Reviews)
                </span>
                <span style={{ color: 'var(--color-border)' }}>|</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                  ✓ Nursery In Stock & Acclimatized
                </span>
              </div>
            </div>

            {/* Price & Savings */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', padding: '1rem 0', borderTop: '1px solid var(--color-border-light)', borderBottom: '1px solid var(--color-border-light)' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary-dark)', fontFamily: 'var(--font-serif)' }}>
                ₹{currentPrice}
              </span>
              {currentMrp > currentPrice && (
                <span style={{ fontSize: '1.15rem', color: 'var(--color-text-subtle)', textDecoration: 'line-through' }}>
                  ₹{currentMrp}
                </span>
              )}
              {currentDiscount > 0 && (
                <span className="badge badge-accent" style={{ fontSize: '0.75rem' }}>
                  Save ₹{currentMrp - currentPrice} ({currentDiscount}%)
                </span>
              )}
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginLeft: 'auto' }}>
                Inclusive of all taxes
              </span>
            </div>

            {/* Short Narrative */}
            {product.shortDescription && (
              <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {product.shortDescription}
              </p>
            )}

            {/* Variants Selector (if any) */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary-dark)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  Select Specification / Size:
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        style={{
                          padding: '0.65rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                          backgroundColor: isSelected ? 'var(--color-primary-subtle)' : 'var(--color-surface)',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)',
                          fontSize: '0.85rem',
                          fontWeight: isSelected ? 600 : 400,
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        <span>{v.name}</span>
                        <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>₹{v.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Botanical Care Specs Pill Matrix */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', padding: '1rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-light)' }}>
              {product.lightRequirement && (
                <div>
                  <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sun size={12} color="var(--color-accent-gold)" /> Sunlight
                  </span>
                  <strong style={{ fontSize: '0.8125rem', color: 'var(--color-primary-dark)', display: 'block', marginTop: '2px' }}>
                    {product.lightRequirement}
                  </strong>
                </div>
              )}
              {product.wateringNeed && (
                <div>
                  <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Droplets size={12} color="var(--color-primary-light)" /> Water
                  </span>
                  <strong style={{ fontSize: '0.8125rem', color: 'var(--color-primary-dark)', display: 'block', marginTop: '2px' }}>
                    {product.wateringNeed}
                  </strong>
                </div>
              )}
              {product.difficulty && (
                <div>
                  <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={12} color="var(--color-accent)" /> Care Level
                  </span>
                  <strong style={{ fontSize: '0.8125rem', color: 'var(--color-primary-dark)', display: 'block', marginTop: '2px' }}>
                    {product.difficulty}
                  </strong>
                </div>
              )}
              <div>
                <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={12} color="var(--color-primary)" /> Pet Safe
                </span>
                <strong style={{ fontSize: '0.8125rem', color: 'var(--color-primary-dark)', display: 'block', marginTop: '2px' }}>
                  {product.petFriendly ? 'Yes (Safe)' : 'No (Elevate)'}
                </strong>
              </div>
            </div>

            {/* Quantity Selector & Action CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              
              {/* Quantity */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-surface)',
                }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ padding: '0.75rem 1rem', color: 'var(--color-primary-dark)' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ fontSize: '1rem', fontWeight: 600, minWidth: '32px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ padding: '0.75rem 1rem', color: 'var(--color-primary-dark)' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => addToCart(product, quantity, selectedVariant)}
                className="btn btn-primary btn-lg"
                style={{ flex: '1 1 200px', gap: '8px' }}
              >
                <ShoppingBag size={18} />
                <span>Add to Botanical Bag • ₹{currentPrice * quantity}</span>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Save to Wishlist"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: isWishlisted ? 'var(--color-accent-light)' : 'var(--color-surface)',
                  color: isWishlisted ? 'var(--color-accent)' : 'var(--color-primary-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <Heart size={20} fill={isWishlisted ? 'var(--color-accent)' : 'none'} />
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                aria-label="Share product"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Share2 size={18} />
              </button>

            </div>

            {/* Value Guarantees Banner */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)', paddingTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={16} color="var(--color-primary)" />
                <span>Complimentary White-Glove Nursery Delivery on orders over ₹999</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RotateCcw size={16} color="var(--color-primary)" />
                <span>14-Day Transit Health Guarantee with 100% complimentary replacement</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Stethoscope size={16} color="var(--color-accent)" />
                <span>Free Plant Doctor AI diagnosis & lifetime horticultural concierge support</span>
              </div>
            </div>

          </div>
        </div>

        {/* Detailed Tabs (Description, Care Guide, Specs, Shipping) */}
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'clamp(1.5rem, 4vw, 3rem)', marginBottom: '5rem' }}>
          
          {/* Tab Navigation */}
          <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--color-border-light)', paddingBottom: '1rem', overflowX: 'auto', marginBottom: '2rem' }}>
            {[
              { id: 'description', label: 'Botanical Narrative & Provenance' },
              { id: 'care', label: 'Horticultural Care Guide' },
              { id: 'specs', label: 'Specifications & Planter Fit' },
              { id: 'shipping', label: 'White-Glove Delivery Guarantee' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  fontSize: '0.95rem',
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  paddingBottom: '0.5rem',
                  borderBottom: activeTab === tab.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'description' && (
            <div style={{ maxWidth: '800px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
                About {product.name}
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                {product.description}
              </p>
              {product.suitableFor && (
                <div style={{ padding: '1rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-sm)' }}>
                  <strong style={{ fontSize: '0.875rem', color: 'var(--color-primary-dark)' }}>Ideal Architectural Sanctuary Placement:</strong>
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginLeft: '6px' }}>{product.suitableFor}</span>
                </div>
              )}
            </div>
          )}

          {activeTab === 'care' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)' }}>
                <Sun size={20} color="var(--color-accent-gold)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>
                  Sunlight & Orientation
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Thrives best in {product.lightRequirement || 'Bright Indirect'} light. Rotate 90 degrees every month to ensure balanced canopy symmetry.
                </p>
              </div>

              <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)' }}>
                <Droplets size={20} color="var(--color-primary-light)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>
                  Hydration & Humidity
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Hydrate on a {product.wateringNeed || 'Weekly'} basis. Check the top two inches of potting medium with your finger before applying water.
                </p>
              </div>

              <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)' }}>
                <Sparkles size={20} color="var(--color-accent)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)', marginBottom: '0.4rem' }}>
                  Organic Nutrition
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Supplement with cold marine kelp bio-tonic once every 3-4 weeks during active growth for vibrant foliage gloss.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div style={{ maxWidth: '640px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-text-muted)', width: '40%' }}>Plant Height / Size</td>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-primary-dark)', fontWeight: 600 }}>{product.plantSize || 'Medium (14-18 inch)'}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-text-muted)' }}>Porous / Planter Material</td>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-primary-dark)', fontWeight: 600 }}>{product.potMaterial || 'Ceramic / Terracotta compatible'}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-text-muted)' }}>Pet Safety Status</td>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-primary-dark)', fontWeight: 600 }}>{product.petFriendly ? 'Pet Safe & Non-Toxic' : 'Non Pet-Friendly (Elevate on stands)'}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-text-muted)' }}>Potting Medium</td>
                    <td style={{ padding: '0.75rem 0', color: 'var(--color-primary-dark)', fontWeight: 600 }}>Organic Aroid Blend (Pine Bark, Perlite, Worm Castings)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div style={{ maxWidth: '800px', fontSize: '0.925rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              <p>
                Every botanical specimen from Grow Naturals undergoes a 48-hour conditioning and hydration process before dispatch. Plants are secured in custom shock-absorbing ventilated wooden crates to prevent soil displacement and leaf bruising during transit.
              </p>
              <p>
                <strong>14-Day Guarantee:</strong> If your plant experiences stress during transit, simply snap a photo and submit it to our Plant Doctor or WhatsApp concierge for a 100% complimentary replacement.
              </p>
            </div>
          )}

        </div>

        {/* Related Botanicals Section */}
        {relatedProducts.length > 0 && (
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', fontWeight: 600 }}>
                Harmonious Pairings
              </span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
                You May Also Admire
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.75rem' }}>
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
