'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CategoryFilteredProducts } from '@/components/ui/CategoryFilteredProducts';
import { PageHero } from '@/components/ui/PageHero';
import { ArrowRight, Sparkles, Flower2, Box, TreeDeciduous, Leaf } from 'lucide-react';
import farmCultivationImg from '@/assets/farm/cultivation.png';
import plantsHeroImg from '@/assets/plants-hero.png';
import potsHeroImg from '@/assets/pots-hero.png';
import flowersHeroImg from '@/assets/flowers-hero.png';
import seedsHeroImg from '@/assets/seeds-hero.png';

interface HeroConfig {
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  titleHighlight: string;
  subtitle: string;
  bgImage: any;
  bgColor: string;
  accentColor: string;
  gradientOverlay: string;
  ctaText: string;
  ctaHref: string;
  stats: { val: string; label: string }[];
}

const HERO_CONFIGS: Record<string, HeroConfig> = {
  all: {
    badge: 'BOTANICAL CATALOGUE & SPECIMENS',
    badgeIcon: <Sparkles size={13} color="#F4A261" />,
    title: 'Curated Flora &',
    titleHighlight: 'Architectural Pottery',
    subtitle: 'Explore hand-nurtured nursery plants, rare variegated specimens, organic seed mixes, and Tuscan clay pottery.',
    bgImage: plantsHeroImg,
    bgColor: '#28100A',
    accentColor: '#F4A261',
    gradientOverlay: 'linear-gradient(135deg, rgba(61, 26, 18, 0.92) 0%, rgba(27, 67, 50, 0.82) 60%, rgba(13, 40, 24, 0.94) 100%)',
    ctaText: 'Take 60s Plant Quiz',
    ctaHref: '/quiz',
    stats: [
      { val: '500+', label: 'Curated Varieties' },
      { val: '100%', label: 'Transit Safe' },
      { val: '4.9 ★', label: 'Verified Reviews' },
    ],
  },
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
    ctaText: 'Explore Blooming Orchids',
    ctaHref: '/category/flowers',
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
    ctaText: 'Browse Terracotta Planters',
    ctaHref: '/category/pots',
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
    ctaText: 'Shop Seed Bundles',
    ctaHref: '/category/seeds',
    stats: [
      { val: '98%', label: 'Germination Rate' },
      { val: 'Non-GMO', label: '100% Organic' },
      { val: 'Fast Harvest', label: 'Kitchen Ready' },
    ],
  },
  plants: {
    badge: 'ARCHITECTURAL INDOOR PLANTS & TREES',
    badgeIcon: <Leaf size={14} color="#52B788" />,
    title: 'Statement Palms &',
    titleHighlight: 'Air-Purifying Greens',
    subtitle: 'Acclimatized fiddle leaf figs, split-leaf monsteras, and gold-striped snake plants nurtured for healthy indoor living.',
    bgImage: plantsHeroImg,
    bgColor: '#0C2618',
    accentColor: '#52B788',
    gradientOverlay: 'linear-gradient(135deg, rgba(12, 38, 24, 0.82) 0%, rgba(25, 68, 45, 0.72) 55%, rgba(10, 25, 18, 0.85) 100%)',
    ctaText: 'Explore Indoor Foliage',
    ctaHref: '/category/indoor-plants',
    stats: [
      { val: '100%', label: 'Acclimatized' },
      { val: 'NASA Clean', label: 'Air Filtering' },
      { val: '14 Days', label: 'Transit Guarantee' },
    ],
  },
  care: {
    badge: 'ORGANIC SOILS, FOOD & PRUNING TOOLS',
    badgeIcon: <Sparkles size={14} color="#F59E0B" />,
    title: 'Bio-Active Elixirs &',
    titleHighlight: 'Precision Care Tools',
    subtitle: 'Enriched organic potting mix, cold-pressed seaweed foliage spray, and Japanese steel bypass pruning shears for plant wellness.',
    bgImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1800&q=80',
    bgColor: '#28190A',
    accentColor: '#F59E0B',
    gradientOverlay: 'linear-gradient(135deg, rgba(40, 25, 10, 0.94) 0%, rgba(60, 42, 18, 0.86) 55%, rgba(15, 30, 20, 0.92) 100%)',
    ctaText: 'Shop Plant Care Essentials',
    ctaHref: '/products?category=care',
    stats: [
      { val: '100%', label: 'Organic Bio-Nutrients' },
      { val: 'Cold-Pressed', label: 'Kelp Spray' },
      { val: 'Forged Steel', label: 'Japanese Pruners' },
    ],
  },
};

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);

  useEffect(() => {
    const catFromUrl = searchParams.get('category') || 'all';
    setActiveCategory(catFromUrl);
    window.scrollTo(0, 0);
  }, [searchParams]);

  // Alias maps for categories
  const currentKey =
    activeCategory === 'indoor' || activeCategory === 'outdoor'
      ? 'plants'
      : activeCategory === 'soils' || activeCategory === 'fertilizers' || activeCategory === 'tools'
      ? 'care'
      : HERO_CONFIGS[activeCategory]
      ? activeCategory
      : 'all';

  const currentHero = HERO_CONFIGS[currentKey];

  return (
    <>
      {/* Category-Specific Dedicated Hero Banner */}
      <PageHero
        badge={currentHero.badge}
        badgeIcon={currentHero.badgeIcon}
        title={currentHero.title}
        titleHighlight={currentHero.titleHighlight}
        subtitle={currentHero.subtitle}
        bgImage={currentHero.bgImage}
        bgColor={currentHero.bgColor}
        accentColor={currentHero.accentColor}
        gradientOverlay={currentHero.gradientOverlay}
        stats={currentHero.stats}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link
            href={currentHero.ctaHref}
            style={{
              borderRadius: '999px',
              padding: '0.65rem 1.6rem',
              backgroundColor: currentHero.accentColor,
              color: '#FFFFFF',
              border: 'none',
              boxShadow: `0 8px 24px ${currentHero.accentColor}66`,
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>{currentHero.ctaText}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </PageHero>

      <div style={{ backgroundColor: '#F9F8F3', minHeight: '85vh', padding: '1rem 0 3rem 0' }}>
        <CategoryFilteredProducts
          activeCategory={activeCategory}
          onCategoryChange={(newCat) => setActiveCategory(newCat)}
        />
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <p style={{ fontFamily: 'var(--font-sans)', color: '#666666', fontSize: '0.95rem' }}>
            Loading Botanical Catalog...
          </p>
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
