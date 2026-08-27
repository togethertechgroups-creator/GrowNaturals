import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

let categoriesCache: { data: any; timestamp: number } | null = null;
const CACHE_TTL_MS = 60 * 1000;

const FALLBACK_CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Flowers & Blooming',
    slug: 'flowers',
    description: 'Hand-nurtured blooming perennials, exotic orchids, and fragrant botanical centerpieces that bring elegance and life to any sanctuary.',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1000&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1566835261453-6258f1a14a60?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    subcategories: [
      { name: 'Exotic Orchids', slug: 'exotic-orchids', description: 'Rare Phalaenopsis and Dendrobium blooms' },
      { name: 'Indoor Flowering', slug: 'indoor-flowering', description: 'Low-light tolerant blossoms for rooms' },
      { name: 'Patio & Balcony Blooms', slug: 'patio-blooms', description: 'Sun-loving vibrant floral clusters' },
      { name: 'Fragrant Botanicals', slug: 'fragrant-plants', description: 'Jasmine, Gardenia, and night-blooming aromas' },
    ],
    _count: { products: 12 },
  },
  {
    id: 'cat-2',
    name: 'Architectural Pots & Planters',
    slug: 'pots',
    description: 'Handcrafted terracotta, artisanal ceramic, and stone-composite planters sculpted to complement both modern interior spaces and lush landscape gardens.',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    subcategories: [
      { name: 'Artisanal Terracotta', slug: 'terracotta-pots', description: 'Hand-thrown porous clay with natural patina' },
      { name: 'Glazed Ceramic', slug: 'ceramic-planters', description: 'Minimalist stoneware with organic matte finishes' },
      { name: 'Fiberstone & Architectural', slug: 'fiberstone-planters', description: 'Lightweight weather-resistant statement pieces' },
    ],
    _count: { products: 16 },
  },
  {
    id: 'cat-3',
    name: 'Landscaping & Specimen Plants',
    slug: 'landscaping',
    description: 'Architectural specimen trees, sculpted topiary, lush foliage, and comprehensive landscape curation.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    subcategories: [
      { name: 'Specimen Trees & Palms', slug: 'specimen-trees', description: 'Fiddle Leaf Fig, Areca, Ravenala, and Olive' },
      { name: 'Vertical & Balcony Greening', slug: 'vertical-greenery', description: 'Climbers, trailing ivies, and modular walls' },
    ],
    _count: { products: 8 },
  },
];

export async function GET() {
  try {
    if (categoriesCache && Date.now() - categoriesCache.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(categoriesCache.data, {
        headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
      });
    }

    let categories: any[] = [];
    try {
      if (prisma && prisma.category) {
        categories = await prisma.category.findMany({
          include: {
            subcategories: true,
            _count: {
              select: { products: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        });
      }
    } catch (dbErr) {
      console.warn('Database query skipped, using fallback categories:', dbErr);
    }

    if (!categories || categories.length === 0) {
      categories = FALLBACK_CATEGORIES;
    }

    const payload = { success: true, categories };
    categoriesCache = { data: payload, timestamp: Date.now() };

    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ success: true, categories: FALLBACK_CATEGORIES }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
    });
  }
}
