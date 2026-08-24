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
    let recommendedProducts = await prisma.product.findMany({
      where: {
        slug: { in: diagnosis.recommendedProductSlugs },
        status: 'ACTIVE',
      },
      include: { category: true },
    });

    // Fallback if specific slugs not matched: fetch from care or pots category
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

    // Save submission to database for future analytics / admin review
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
