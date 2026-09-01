import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const SLUG_FALLBACK_PRODUCTS: Record<string, any> = {
  'blush-serenity-floral-bouquet': {
    id: 'prod-3d-1',
    name: 'Blush Serenity Floral Bouquet',
    slug: 'blush-serenity-floral-bouquet',
    description: 'An artisanal luxury arrangement of hand-nurtured blush garden roses, cascading cymbidium orchids, and fragrant eucalyptus sprigs curated in a signature stoneware urn.',
    shortDescription: 'Artisanal luxury arrangement of blush roses and cascading orchids.',
    sku: 'FLR-BLUSH-01',
    price: 3899,
    mrp: 4999,
    discount: 22,
    stock: 10,
    status: 'ACTIVE',
    rating: 4.9,
    reviewCount: 42,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    lightRequirement: 'Filtered Indirect Sunlight',
    wateringNeed: 'Daily misting with fresh hydration reservoir',
    difficulty: 'Delicate Care',
    petFriendly: true,
    airPurifying: true,
    heightRange: '18 - 22 Inches',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80',
    ]),
    category: { name: 'Flowers & Blooming', slug: 'flowers' },
    subcategory: { name: 'Exotic Orchids', slug: 'exotic-orchids' },
    variants: [
      { id: 'v1', name: 'Signature Urn', price: 3899, sku: 'FLR-BLUSH-01-S' },
      { id: 'v2', name: 'Grand Sovereign Vessel', price: 5499, sku: 'FLR-BLUSH-01-G' },
    ],
  },
  'scarlet-flamingo-anthurium': {
    id: 'prod-3d-2',
    name: 'Scarlet Flamingo Anthurium',
    slug: 'scarlet-flamingo-anthurium',
    description: 'A striking tropical specimen featuring glossy, heart-shaped scarlet spathes that bloom year-round with contrasting deep emerald foliage.',
    shortDescription: 'Striking tropical specimen with glossy scarlet blooms.',
    sku: 'FLR-ANTH-02',
    price: 2499,
    mrp: 3199,
    discount: 21,
    stock: 14,
    status: 'ACTIVE',
    rating: 4.8,
    reviewCount: 38,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    lightRequirement: 'Bright Indirect Light',
    wateringNeed: 'Every 5-7 days when top inch dries',
    difficulty: 'Easy to Moderate',
    petFriendly: false,
    airPurifying: true,
    heightRange: '16 - 20 Inches',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
    ]),
    category: { name: 'Flowers & Blooming', slug: 'flowers' },
    subcategory: { name: 'Indoor Flowering', slug: 'indoor-flowering' },
    variants: [
      { id: 'v3', name: 'Hand-Thrown Terracotta', price: 2499, sku: 'FLR-ANTH-02-T' },
      { id: 'v4', name: 'Obsidian Fiberstone', price: 2999, sku: 'FLR-ANTH-02-F' },
    ],
  },
  'fiddle-leaf-fig-tree': {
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
    category: { name: 'Landscaping & Specimen Plants', slug: 'landscaping' },
    subcategory: { name: 'Specimen Trees & Palms', slug: 'specimen-trees' },
    variants: [],
  },
  'phalaenopsis-royal-orchid-cascade': {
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
    category: { name: 'Flowers & Blooming', slug: 'flowers' },
    subcategory: { name: 'Exotic Orchids', slug: 'exotic-orchids' },
    variants: [],
  },
  'monstera-deliciosa': {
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
    category: { name: 'Landscaping & Specimen Plants', slug: 'landscaping' },
    subcategory: { name: 'Indoor Luxury Plants', slug: 'specimen-trees' },
    variants: [],
  },
  'hand-thrown-tuscan-terracotta-planter': {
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
    category: { name: 'Architectural Pots & Planters', slug: 'pots' },
    subcategory: { name: 'Artisanal Terracotta', slug: 'terracotta-pots' },
    variants: [],
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    let product: any = null;
    let relatedProducts: any[] = [];

    try {
      if (prisma && prisma.product) {
        product = await prisma.product.findUnique({
          where: { slug },
          include: {
            category: true,
            subcategory: true,
            variants: true,
          },
        });

        if (product) {
          relatedProducts = await prisma.product.findMany({
            where: {
              categoryId: product.categoryId,
              id: { not: product.id },
              status: 'ACTIVE',
            },
            include: {
              category: true,
            },
            take: 4,
          });
        }
      }
    } catch (dbErr) {
      console.warn('Database query skipped for slug, using fallback:', dbErr);
    }

    if (!product) {
      product = SLUG_FALLBACK_PRODUCTS[slug] || SLUG_FALLBACK_PRODUCTS['fiddle-leaf-fig-tree'];
      relatedProducts = Object.values(SLUG_FALLBACK_PRODUCTS).filter((p: any) => p.slug !== slug).slice(0, 3);
    }

    return NextResponse.json({ success: true, product, relatedProducts });
  } catch (error) {
    console.error('Error fetching product by slug:', error);
    const fallback = SLUG_FALLBACK_PRODUCTS['fiddle-leaf-fig-tree'];
    return NextResponse.json({ success: true, product: fallback, relatedProducts: [] });
  }
}
