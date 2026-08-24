import { NextResponse } from 'next/server';
import { getCurrentCustomer } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const payload = await getCurrentCustomer();
    if (!payload) {
      return NextResponse.json({ success: false, customer: null }, { status: 401 });
    }

    const customer = await prisma.customer.findUnique({
      where: { id: payload.customerId },
      include: {
        addresses: true,
      },
    });

    if (!customer) {
      return NextResponse.json({ success: false, customer: null }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        addresses: customer.addresses,
      },
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json({ success: false, customer: null }, { status: 500 });
  }
}
