import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

let categoriesCache: { data: any; timestamp: number } | null = null;
const CACHE_TTL_MS = 60 * 1000;

export async function GET() {
  try {
    if (categoriesCache && Date.now() - categoriesCache.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(categoriesCache.data, {
        headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
      });
    }

    const categories = await prisma.category.findMany({
      include: {
        subcategories: true,
        _count: {
          select: { products: true },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    const payload = { success: true, categories };
    categoriesCache = { data: payload, timestamp: Date.now() };

    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch categories' }, { status: 500 });
  }
}
