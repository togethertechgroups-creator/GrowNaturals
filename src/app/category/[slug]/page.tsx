import React from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ui/ProductCard';
import { PageHero } from '@/components/ui/PageHero';
import { Sparkles, ArrowLeft, Flower2, Box, TreeDeciduous, Leaf } from 'lucide-react';
import plantsHeroImg from '@/assets/plants-hero.png';
import potsHeroImg from '@/assets/pots-hero.png';
import flowersHeroImg from '@/assets/flowers-hero.png';
import seedsHeroImg from '@/assets/seeds-hero.png';

interface CategoryPageProps {
  params: Promise<{ slug: string }> | { slug: string };
  searchParams?: Promise<{ subcategory?: string }> | { subcategory?: string };
}

interface HeroConfig {
  badge: string;
  badgeIcon?: React.ReactNode;
  title: string;
  titleHighlight: string;
  subtitle: string;
  bgImage: string | StaticImageData;
  bgColor: string;
  accentColor: string;
  gradientOverlay: string;
  stats: { val: string; label: string }[];
}

const CATEGORY_HEROES: Record<string, HeroConfig> = {
  flowers: {
    badge: 'EXOTIC BLOOMS & FLOWERING FLORA',
    badgeIcon: <Flower2 size={14} color="#E85D04" />,
    title: 'Royal Orchids &',
    titleHighlight: 'Fragrant Blooms',
    subtitle: 'Hand-nurtured blooming perennials, double-stemmed Phalaenopsis orchids, and scarlet anthuriums for lasting floral elegance.',
    bgImage: flowersHeroImg,
    bgColor: '#300C1C',
    accentColor: '#E85D04',
    gradientOverlay: 'linear-gradient(135deg, rgba(48, 12, 28, 0.82) 0%, rgba(85, 25, 45, 0.72) 55%, rgba(20, 35, 25, 0.85) 100%)',
    stats: [
      { val: '200+', label: 'Blooming Varieties' },
      { val: '100%', label: 'Bud Guarantee' },
      { val: 'Year-Round', label: 'Floral Blooms' },
    ],
  },
  pots: {
    badge: 'ARTISANAL CLAY & STONEWARE POTTERY',
    badgeIcon: <Box size={14} color="#D97706" />,
    title: 'Tuscan Terracotta &',
    titleHighlight: 'Glazed Ceramic Pots',
    subtitle: 'Artisanal porous Italian terracotta planters, matte sage ceramic urns, and stone-composite planters crafted for root health.',
    bgImage: potsHeroImg,
    bgColor: '#32190C',
    accentColor: '#D97706',
    gradientOverlay: 'linear-gradient(135deg, rgba(50, 25, 12, 0.82) 0%, rgba(70, 38, 18, 0.72) 55%, rgba(20, 35, 20, 0.85) 100%)',
    stats: [
      { val: 'High-Fired', label: 'Italian Clay' },
      { val: '100%', label: 'Drainage Safe' },
      { val: 'Frost-Proof', label: 'Weather Resistant' },
    ],
  },
  seeds: {
    badge: 'HEIRLOOM SEEDS & ORGANIC SPROUTING',
    badgeIcon: <TreeDeciduous size={14} color="#10B981" />,
    title: 'Microgreens, Veggies &',
    titleHighlight: 'Flower Seed Bundles',
    subtitle: 'High-germination fenugreek, sweet bell pepper, zinnia lilliput mix, and organic microgreen sprouting kits for balcony gardens.',
    bgImage: seedsHeroImg,
    bgColor: '#0A2A19',
    accentColor: '#10B981',
    gradientOverlay: 'linear-gradient(135deg, rgba(10, 42, 25, 0.82) 0%, rgba(20, 68, 40, 0.72) 55%, rgba(12, 32, 20, 0.85) 100%)',
    stats: [
      { val: '98%', label: 'Germination Rate' },
      { val: 'Non-GMO', label: '100% Organic' },
      { val: 'Fast Harvest', label: 'Kitchen Ready' },
    ],
  },
  'indoor-plants': {
    badge: 'ARCHITECTURAL INDOOR PLANTS & TREES',
    badgeIcon: <Leaf size={14} color="#52B788" />,
    title: 'Statement Palms &',
    titleHighlight: 'Air-Purifying Greens',
    subtitle: 'Acclimatized fiddle leaf figs, split-leaf monsteras, and gold-striped snake plants nurtured for healthy indoor living.',
    bgImage: plantsHeroImg,
    bgColor: '#0C2618',
    accentColor: '#52B788',
    gradientOverlay: 'linear-gradient(135deg, rgba(12, 38, 24, 0.82) 0%, rgba(25, 68, 45, 0.72) 55%, rgba(10, 25, 18, 0.85) 100%)',
    stats: [
      { val: '100%', label: 'Acclimatized' },
      { val: 'NASA Clean', label: 'Air Filtering' },
      { val: '14 Days', label: 'Transit Guarantee' },
    ],
  },
};

export async function generateMetadata({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const title = (slug || 'plants')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title: `${title} — Botanical Luxury | Grow Naturals`,
    description: 'Discover luxury botanicals, seeds, and architectural planters at Grow Naturals.',
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const slug = resolvedParams.slug;
  const subcategorySlug = resolvedSearchParams.subcategory;

  let category: any = null;
  let products: any[] = [];

  try {
    if (prisma && prisma.category) {
      category = await prisma.category.findUnique({
        where: { slug },
        include: { subcategories: true },
      });
    }
  } catch (e) {
    console.warn('Prisma category query skipped:', e);
  }

  if (!category) {
    const FALLBACK_CATS: Record<string, any> = {
      flowers: {
        id: 'cat-1',
        name: 'Flowers & Blooming',
        slug: 'flowers',
        description: 'Hand-nurtured blooming perennials, exotic orchids, and fragrant botanical centerpieces that bring elegance and life to any sanctuary.',
        image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1000&q=80',
        subcategories: [
          { id: 'sub-1', name: 'Exotic Orchids', slug: 'exotic-orchids' },
          { id: 'sub-2', name: 'Indoor Flowering', slug: 'indoor-flowering' },
        ],
      },
      pots: {
        id: 'cat-2',
        name: 'Architectural Pots & Planters',
        slug: 'pots',
        description: 'Handcrafted terracotta, artisanal ceramic, and stone-composite planters sculpted to complement both modern interior spaces and lush landscape gardens.',
        image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80',
        subcategories: [
          { id: 'sub-3', name: 'Artisanal Terracotta', slug: 'terracotta-pots' },
          { id: 'sub-4', name: 'Glazed Ceramic', slug: 'ceramic-planters' },
        ],
      },
      'indoor-plants': {
        id: 'cat-3',
        name: 'Indoor Plants & Specimen Trees',
        slug: 'indoor-plants',
        description: 'Lush architectural indoor statement trees and air-purifying foliage.',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
        subcategories: [],
      },
      seeds: {
        id: 'cat-4',
        name: 'Seeds & Sprouting',
        slug: 'seeds',
        description: 'Rare heirloom seeds, flower seed bundles, and organic microgreen starter kits.',
        image: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a85?auto=format&fit=crop&w=1000&q=80',
        subcategories: [],
      },
    };

    category = FALLBACK_CATS[slug] || {
      id: 'cat-gen',
      name: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      slug: slug,
      description: 'Hand-nurtured botanical selections curated for discerning sanctuaries.',
      subcategories: [],
    };
  }

  const customHero = CATEGORY_HEROES[slug] || {
    badge: 'CURATED BOTANICAL CATEGORY',
    title: category.name,
    titleHighlight: 'Collection',
    subtitle: category.description || 'Hand-nurtured botanical selections curated for discerning sanctuaries.',
    bgImage: category.image || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1800&q=80',
    bgColor: '#0D2818',
    accentColor: '#F4A261',
    gradientOverlay: 'linear-gradient(135deg, rgba(13, 40, 24, 0.94) 0%, rgba(27, 67, 50, 0.88) 55%, rgba(18, 52, 33, 0.92) 100%)',
    stats: [
      { val: `${products.length || 12}+`, label: 'Available Items' },
      { val: '100%', label: 'Transit Guarantee' },
      { val: '4.9 ★', label: 'Rating' },
    ],
  };

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh' }}>
      {/* Category Top Dedicated PageHero Banner */}
      <PageHero
        badge={customHero.badge}
        badgeIcon={customHero.badgeIcon}
        title={customHero.title}
        titleHighlight={customHero.titleHighlight}
        subtitle={customHero.subtitle}
        bgImage={customHero.bgImage}
        bgColor={customHero.bgColor}
        accentColor={customHero.accentColor}
        gradientOverlay={customHero.gradientOverlay}
        stats={customHero.stats}
      />

      {/* Subcategory Navigation Pills */}
      {category.subcategories && category.subcategories.length > 0 && (
        <section style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container" style={{ padding: '1rem var(--container-padding)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 600, marginRight: '8px' }}>
                Disciplines:
              </span>
              <Link
                href={`/category/${category.slug}`}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8125rem',
                  fontWeight: !subcategorySlug ? 600 : 400,
                  backgroundColor: !subcategorySlug ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                  color: !subcategorySlug ? '#FFFFFF' : 'var(--color-text-primary)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                All {category.name}
              </Link>
              {category.subcategories.map((sub: any) => {
                const isActive = subcategorySlug === sub.slug;
                return (
                  <Link
                    key={sub.id}
                    href={`/category/${category.slug}?subcategory=${sub.slug}`}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8125rem',
                      fontWeight: isActive ? 600 : 400,
                      backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                      color: isActive ? '#FFFFFF' : 'var(--color-text-primary)',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {sub.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Product Grid Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              Showing <strong>{products.length}</strong> botanical items
            </span>
            <Link
              href="/quiz"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8125rem',
                color: 'var(--color-accent)',
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} />
              <span>Unsure? Take the 60s Finder Quiz</span>
            </Link>
          </div>

          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>
                New seasonal cultivars arriving shortly in this category.
              </p>
              <Link href="/products" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
                Browse Complete Catalog
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.75rem',
              }}
            >
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
