import { NextRequest, NextResponse } from 'next/server';
import { getCurrentCustomer } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const auth = await getCurrentCustomer();
    if (!auth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const addresses = await prisma.address.findMany({
      where: { customerId: auth.customerId },
      orderBy: { isDefault: 'desc' },
    });

    return NextResponse.json({ success: true, addresses });
  } catch (error) {
    console.error('Error fetching addresses:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch addresses' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await getCurrentCustomer();
    if (!auth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, phone, street, landmark, city, state, postalCode, country = 'India', isDefault = false } = body;

    if (!name || !phone || !street || !city || !state || !postalCode) {
      return NextResponse.json({ success: false, error: 'All mandatory address fields are required' }, { status: 400 });
    }

    // If setting as default, clear other default addresses
    if (isDefault) {
      await prisma.address.updateMany({
        where: { customerId: auth.customerId },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        customerId: auth.customerId,
        name,
        phone,
        street,
        landmark: landmark || null,
        city,
        state,
        postalCode,
        country,
        isDefault,
      },
    });

    return NextResponse.json({ success: true, address });
  } catch (error) {
    console.error('Error creating address:', error);
    return NextResponse.json({ success: false, error: 'Failed to save address' }, { status: 500 });
  }
}
