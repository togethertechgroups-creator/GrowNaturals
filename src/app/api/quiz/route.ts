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

    let matchedProducts = await prisma.product.findMany({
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

    // Save quiz response to DB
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
    return NextResponse.json({ success: false, error: 'Failed to process quiz answers' }, { status: 500 });
  }
}
