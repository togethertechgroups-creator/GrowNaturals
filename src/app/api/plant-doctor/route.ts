import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { diagnosePlantImage } from '@/services/ai/plantDoctorService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, symptomHint, plantNameHint, email } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: 'Please provide or upload a plant photo for diagnosis.' },
        { status: 400 }
      );
    }

    // Run AI Diagnosis through isolated service
    const diagnosis = await diagnosePlantImage(image, symptomHint, plantNameHint);

    // Fetch matching recommended products from DB
    let recommendedProducts: any[] = [];
    try {
      if (prisma && prisma.product) {
        recommendedProducts = await prisma.product.findMany({
          where: {
            slug: { in: diagnosis.recommendedProductSlugs },
            status: 'ACTIVE',
          },
          include: { category: true },
        });

        if (recommendedProducts.length === 0) {
          recommendedProducts = await prisma.product.findMany({
            where: {
              category: { slug: { in: ['seeds-soil-care', 'pots'] } },
              status: 'ACTIVE',
            },
            include: { category: true },
            take: 2,
          });
        }
      }
    } catch (dbErr) {
      console.warn('DB lookup skipped in Plant Doctor:', dbErr);
    }

    if (recommendedProducts.length === 0) {
      recommendedProducts = [
        {
          id: 'care-1',
          name: 'Organic Neem Oil Botanical Shield',
          slug: 'organic-neem-oil-shield',
          price: 499,
          mrp: 699,
          discount: 28,
          images: JSON.stringify(['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80']),
          category: { name: 'Plant Care', slug: 'care' },
        },
        {
          id: 'care-2',
          name: 'Bio-Active Humus & Perlite Potting Mix',
          slug: 'bio-active-potting-mix',
          price: 399,
          mrp: 549,
          discount: 27,
          images: JSON.stringify(['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80']),
          category: { name: 'Plant Care', slug: 'care' },
        },
      ];
    }

    // Save submission to database (best-effort)
    try {
      if (prisma && prisma.plantDoctorSubmission) {
        const imageRefToStore = image.length > 500 ? `${image.substring(0, 100)}...[data-url]` : image;
        await prisma.plantDoctorSubmission.create({
          data: {
            imageUrl: imageRefToStore,
            symptomHint: symptomHint || null,
            plantNameHint: plantNameHint || null,
            diagnosisResult: JSON.stringify(diagnosis),
            confidence: diagnosis.confidence,
            primaryCause: diagnosis.likelyCause,
            recommendedCategory: diagnosis.recommendedProductCategory,
            userEmail: email || null,
          },
        });
      }
    } catch (saveErr) {
      console.warn('Could not persist Plant Doctor submission to DB:', saveErr);
    }

    return NextResponse.json({
      success: true,
      diagnosis,
      recommendedProducts,
    });
  } catch (error) {
    console.error('Plant doctor API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to analyze botanical image. Please try another angle or contact our expert concierge directly.',
      },
      { status: 500 }
    );
  }
}
