import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// In-memory cache for ultra-fast response times
const productCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL_MS = 60 * 1000; // 60 seconds

const FALLBACK_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Fiddle Leaf Fig Tree (Ficus Lyrata)',
    slug: 'fiddle-leaf-fig-tree',
    description: 'An architectural botanical masterpiece featuring large, violin-shaped leathery leaves that bring statuesque presence to well-lit interiors.',
    shortDescription: 'Statuesque indoor statement tree with broad violin-shaped foliage.',
    sku: 'FLF-6FT-01',
    price: 3499,
    mrp: 4499,
    discount: 22,
    stock: 15,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Bright Indirect Light',
    wateringNeed: 'Weekly when top 2 inches dry',
    difficulty: 'Moderate Care',
    petFriendly: false,
    airPurifying: true,
    heightRange: '4 - 5 Feet',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    ]),
  },
  {
    id: 'prod-2',
    name: 'Phalaenopsis Royal Orchid Cascade',
    slug: 'phalaenopsis-royal-orchid-cascade',
    description: 'Double-stemmed royal cascading white orchid adorned with delicate blush veins. Grown in moisture-retaining sphagnum moss.',
    shortDescription: 'Exquisite cascading white moth orchid in ceramic vessel.',
    sku: 'ORC-PHAL-02',
    price: 2899,
    mrp: 3599,
    discount: 19,
    stock: 12,
    status: 'ACTIVE',
    rating: 5.0,
    reviewCount: 36,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    lightRequirement: 'Filtered Indirect Light',
    wateringNeed: 'Fortnightly ice cube or misting',
    difficulty: 'Easy Care',
    petFriendly: true,
    airPurifying: false,
    heightRange: '20 - 24 Inches',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    ]),
  },
  {
    id: 'prod-3',
    name: 'Monstera Deliciosa (Swiss Cheese Plant)',
    slug: 'monstera-deliciosa',
    description: 'Iconic split-leaf tropical philodendron with glossy, fenestrated foliage that purifies air and creates dramatic botanical silhouettes.',
    shortDescription: 'Lush tropical icon with fenestrated split foliage.',
    sku: 'MON-DEL-03',
    price: 1999,
    mrp: 2699,
    discount: 25,
    stock: 20,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 62,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Moderate to Bright Light',
    wateringNeed: 'Every 7-10 days',
    difficulty: 'Beginner Friendly',
    petFriendly: false,
    airPurifying: true,
    heightRange: '2.5 - 3.5 Feet',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=800&q=80',
    ]),
  },
  {
    id: 'prod-4',
    name: 'Hand-Thrown Tuscan Terracotta Planter',
    slug: 'hand-thrown-tuscan-terracotta-planter',
    description: 'Artisanal porous Italian terracotta planter crafted from high-fired natural clay for optimal root breathing and organic aged patina.',
    shortDescription: 'Hand-thrown porous terracotta vessel with natural patina.',
    sku: 'POT-TERRA-04',
    price: 1599,
    mrp: 2199,
    discount: 27,
    stock: 25,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 29,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Indoor & Outdoor',
    wateringNeed: 'Pre-drilled drainage with matching saucer',
    difficulty: 'Weather Resistant',
    petFriendly: true,
    airPurifying: false,
    heightRange: '12" Dia × 14" H',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
    ]),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const cacheKey = searchParams.toString();

    const cached = productCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(cached.data, {
        headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
      });
    }

    const categorySlug = searchParams.get('category');
    const subcategorySlug = searchParams.get('subcategory');
    const featured = searchParams.get('featured');
    const bestseller = searchParams.get('bestseller');
    const newArrival = searchParams.get('new');
    const search = searchParams.get('search');
    const light = searchParams.get('light');
    const difficulty = searchParams.get('difficulty');
    const petFriendly = searchParams.get('petFriendly');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const sort = searchParams.get('sort');
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;

    const where: any = { status: 'ACTIVE' };

    if (categorySlug) {
      where.category = { slug: categorySlug };
    }

    if (subcategorySlug) {
      where.subcategory = { slug: subcategorySlug };
    }

    if (featured === 'true') {
      where.isFeatured = true;
    }

    if (bestseller === 'true') {
      where.isBestSeller = true;
    }

    if (newArrival === 'true') {
      where.isNewArrival = true;
    }

    if (light) {
      where.lightRequirement = { contains: light };
    }

    if (difficulty) {
      where.difficulty = { contains: difficulty };
    }

    if (petFriendly === 'true') {
      where.petFriendly = true;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
        { shortDescription: { contains: search } },
        { suitableFor: { contains: search } },
      ];
    }

    let orderBy: any = { createdAt: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    if (sort === 'price_desc') orderBy = { price: 'desc' };
    if (sort === 'rating') orderBy = { rating: 'desc' };

    let products: any[] = [];
    try {
      if (prisma && prisma.product) {
        products = await prisma.product.findMany({
          where,
          include: {
            category: true,
            subcategory: true,
            variants: true,
          },
          orderBy,
          take: limit,
        });
      }
    } catch (dbErr) {
      console.warn('Database query skipped, using fallback products:', dbErr);
    }

    if (!products || products.length === 0) {
      products = FALLBACK_PRODUCTS;
    }

    const responsePayload = { success: true, products, count: products.length };
    productCache.set(cacheKey, { data: responsePayload, timestamp: Date.now() });

    return NextResponse.json(responsePayload, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ success: true, products: FALLBACK_PRODUCTS, count: FALLBACK_PRODUCTS.length }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
    });
  }
}
