import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, sunlight, maintenance, budget, purpose, email } = body;

    // Build intelligent Prisma product query
    const where: any = { status: 'ACTIVE' };

    // Match sunlight
    if (sunlight) {
      if (sunlight.includes('Low')) {
        where.lightRequirement = { contains: 'Low' };
      } else if (sunlight.includes('Full')) {
        where.lightRequirement = { contains: 'Sun' };
      } else if (sunlight.includes('Bright')) {
        where.lightRequirement = { contains: 'Bright' };
      }
    }

    // Match budget
    if (budget) {
      if (budget.includes('Under ₹1500') || budget.includes('Under 1500')) {
        where.price = { lte: 1500 };
      } else if (budget.includes('₹1500 - ₹3000') || budget.includes('1500-3000')) {
        where.price = { gte: 1200, lte: 3200 };
      } else if (budget.includes('₹3000+') || budget.includes('3000+')) {
        where.price = { gte: 2500 };
      }
    }

    // Match purpose
    if (purpose) {
      if (purpose.includes('Flowering')) {
        where.category = { slug: 'flowers' };
      } else if (purpose.includes('Air-purifying')) {
        where.description = { contains: 'air' };
      }
    }

    let matchedProducts: any[] = [];
    try {
      if (prisma && prisma.product) {
        matchedProducts = await prisma.product.findMany({
          where,
          include: { category: true },
          take: 6,
        });

        // Fallback if filter is too narrow: fetch featured botanicals
        if (matchedProducts.length < 3) {
          const fallbackProducts = await prisma.product.findMany({
            where: { status: 'ACTIVE', isFeatured: true },
            include: { category: true },
            take: 4,
          });

          // Merge unique
          const existingIds = new Set(matchedProducts.map((p: any) => p.id));
          for (const p of fallbackProducts) {
            if (!existingIds.has(p.id)) {
              matchedProducts.push(p);
            }
          }
        }
      }
    } catch (dbErr) {
      console.warn('DB quiz query skipped:', dbErr);
    }

    if (matchedProducts.length === 0) {
      matchedProducts = [
        {
          id: 'prod-1',
          name: 'Fiddle Leaf Fig Tree (Ficus Lyrata)',
          slug: 'fiddle-leaf-fig-tree',
          price: 3499,
          mrp: 4499,
          discount: 22,
          rating: 4.9,
          lightRequirement: 'Bright Indirect Light',
          difficulty: 'Moderate Care',
          images: JSON.stringify(['https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80']),
          category: { name: 'Landscaping & Specimen Plants', slug: 'landscaping' },
        },
        {
          id: 'prod-2',
          name: 'Phalaenopsis Royal Orchid Cascade',
          slug: 'phalaenopsis-royal-orchid-cascade',
          price: 2899,
          mrp: 3599,
          discount: 19,
          rating: 5.0,
          lightRequirement: 'Filtered Indirect Light',
          difficulty: 'Easy Care',
          images: JSON.stringify(['https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80']),
          category: { name: 'Flowers & Blooming', slug: 'flowers' },
        },
        {
          id: 'prod-3',
          name: 'Monstera Deliciosa (Swiss Cheese Plant)',
          slug: 'monstera-deliciosa',
          price: 1999,
          mrp: 2699,
          discount: 25,
          rating: 4.8,
          lightRequirement: 'Moderate to Bright Light',
          difficulty: 'Beginner Friendly',
          images: JSON.stringify(['https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80']),
          category: { name: 'Landscaping & Specimen Plants', slug: 'landscaping' },
        },
      ];
    }

    // Save quiz response to DB (best effort)
    try {
      if (prisma && prisma.quizResponse) {
        const productIds = matchedProducts.map((p: any) => p.id);
        await prisma.quizResponse.create({
          data: {
            location: location || null,
            sunlight: sunlight || null,
            maintenance: maintenance || null,
            budget: budget || null,
            purpose: purpose || null,
            recommendedProductIds: JSON.stringify(productIds),
            userEmail: email || null,
          },
        });
      }
    } catch (saveErr) {
      console.warn('Could not persist quiz response to DB:', saveErr);
    }

    return NextResponse.json({
      success: true,
      products: matchedProducts,
      profileSummary: {
        location,
        sunlight,
        maintenance,
        budget,
        purpose,
        matchedReason: `Curated specifically for your ${location || 'space'} with ${sunlight || 'available'} light and ${maintenance || 'desired'} care routine.`,
      },
    });
  } catch (error) {
    console.error('Plant quiz error:', error);
    return NextResponse.json({ success: true, products: [], profileSummary: { matchedReason: 'Curated botanicals' } });
  }
}
