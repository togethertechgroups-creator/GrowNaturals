'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/ui/ProductCard';
import { Product, Category } from '@/types';
import {
  Filter,
  X,
  ChevronDown,
  SlidersHorizontal,
  Search,
  Sparkles,
} from 'lucide-react';

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedLight, setSelectedLight] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [selectedPetFriendly, setSelectedPetFriendly] = useState<boolean>(false);
  const [priceRange, setPriceRange] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedLight, selectedDifficulty, selectedPetFriendly, priceRange, sortBy, searchQuery]);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories);
      }
    } catch (e) {
      console.error('Error loading categories:', e);
    }
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.set('category', selectedCategory);
      if (selectedLight) params.set('light', selectedLight);
      if (selectedDifficulty) params.set('difficulty', selectedDifficulty);
      if (selectedPetFriendly) params.set('petFriendly', 'true');
      if (searchQuery) params.set('search', searchQuery);
      if (sortBy) params.set('sort', sortBy);

      if (priceRange === 'under1500') {
        params.set('maxPrice', '1500');
      } else if (priceRange === '1500to3000') {
        params.set('minPrice', '1500');
        params.set('maxPrice', '3000');
      } else if (priceRange === 'above3000') {
        params.set('minPrice', '3000');
      }

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (e) {
      console.error('Error fetching products:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSelectedLight('');
    setSelectedDifficulty('');
    setSelectedPetFriendly(false);
    setPriceRange('');
    setSearchQuery('');
  };

  const activeFiltersCount =
    (selectedCategory ? 1 : 0) +
    (selectedLight ? 1 : 0) +
    (selectedDifficulty ? 1 : 0) +
    (selectedPetFriendly ? 1 : 0) +
    (priceRange ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2rem, 4vw, 3.5rem) 0' }}>
      <div className="container">
        
        {/* Catalog Banner Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Nursery Catalog
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '0.5rem' }}>
            Living Botanicals & Architectural Pots
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '640px', margin: 0 }}>
            Explore hand-nurtured blooming orchids, specimen trees, and hand-thrown planters curated for discerning sanctuaries.
          </p>
        </div>

        {/* Top Control Bar (Search, Active filter count, Sort & Mobile toggle) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            padding: '1rem 1.25rem',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '2rem',
          }}
        >
          {/* Search in catalog */}
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '380px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-subtle)' }} />
            <input
              type="text"
              placeholder="Search botanical catalog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem 0.55rem 2.25rem',
                fontSize: '0.875rem',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-background)',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Mobile Filter Trigger */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="btn btn-secondary btn-sm mobile-filter-btn"
              style={{ gap: '6px' }}
            >
              <SlidersHorizontal size={14} />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            {/* Sort Select */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.5rem 0.85rem',
                  fontSize: '0.8125rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-text-primary)',
                  fontWeight: 500,
                }}
              >
                <option value="featured">Featured Curations</option>
                <option value="rating">Highest Rated</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout (Sidebar + Product Grid) */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem' }} className="catalog-grid-layout">
          
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="desktop-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Active Filters Clear Bar */}
            {activeFiltersCount > 0 && (
              <div style={{ padding: '0.85rem 1rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                  {activeFiltersCount} Active Filter{activeFiltersCount > 1 ? 's' : ''}
                </span>
                <button
                  onClick={clearAllFilters}
                  style={{ fontSize: '0.75rem', color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'underline' }}
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Category Filter */}
            <div>
              <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Category
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button
                  onClick={() => setSelectedCategory('')}
                  style={{
                    textAlign: 'left',
                    fontSize: '0.875rem',
                    fontWeight: selectedCategory === '' ? 600 : 400,
                    color: selectedCategory === '' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    padding: '4px 0',
                  }}
                >
                  All Botanicals
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    style={{
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      fontWeight: selectedCategory === cat.slug ? 600 : 400,
                      color: selectedCategory === cat.slug ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      padding: '4px 0',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{cat.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-subtle)' }}>({cat._count?.products || 0})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sunlight Filter */}
            <div>
              <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Light Requirement
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {['', 'Low', 'Medium', 'Bright', 'Sun'].map((l) => (
                  <button
                    key={l}
                    onClick={() => setSelectedLight(l)}
                    style={{
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      fontWeight: selectedLight === l ? 600 : 400,
                      color: selectedLight === l ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      padding: '4px 0',
                    }}
                  >
                    {l === '' ? 'Any Sunlight' : l === 'Bright' ? 'Bright Indirect Light' : l === 'Sun' ? 'Direct Full Sun' : `${l} Light`}
                  </button>
                ))}
              </div>
            </div>

            {/* Maintenance Comfort */}
            <div>
              <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Maintenance Level
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { value: '', label: 'All Levels' },
                  { value: 'Beginner', label: 'Beginner / Low Care' },
                  { value: 'Moderate', label: 'Moderate Routine' },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setSelectedDifficulty(item.value)}
                    style={{
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      fontWeight: selectedDifficulty === item.value ? 600 : 400,
                      color: selectedDifficulty === item.value ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      padding: '4px 0',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pet Friendly */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>
                <input
                  type="checkbox"
                  checked={selectedPetFriendly}
                  onChange={(e) => setSelectedPetFriendly(e.target.checked)}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--color-primary)' }}
                />
                <span>🐾 Pet-Safe Only</span>
              </label>
            </div>

            {/* Price Range */}
            <div>
              <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Price Range
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { value: '', label: 'All Prices' },
                  { value: 'under1500', label: 'Under ₹1,500' },
                  { value: '1500to3000', label: '₹1,500 – ₹3,000' },
                  { value: 'above3000', label: '₹3,000 & Above' },
                ].map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPriceRange(p.value)}
                    style={{
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      fontWeight: priceRange === p.value ? 600 : 400,
                      color: priceRange === p.value ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      padding: '4px 0',
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* PRODUCT LISTING SECTION */}
          <main>
            {isLoading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.75rem' }}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    style={{
                      height: '380px',
                      backgroundColor: 'var(--color-surface)',
                      borderRadius: 'var(--radius-md)',
                      animation: 'pulse 1.5s infinite ease-in-out',
                    }}
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '4rem 1.5rem',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <p style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                  No botanicals matched your current filter criteria.
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                  Try relaxing your price range or sunlight requirements.
                </p>
                <button onClick={clearAllFilters} className="btn btn-primary btn-sm">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                    Showing <strong>{products.length}</strong> botanical specimens
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    gap: '1.75rem',
                  }}
                >
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </main>

        </div>

      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading botanical catalog...</div>}>
      <ProductsCatalogContent />
    </Suspense>
  );
}
