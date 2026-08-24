import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderNumber, emailOrPhone } = body;

    if (!orderNumber || !emailOrPhone) {
      return NextResponse.json(
        { success: false, error: 'Please enter both Order Number and Email/Phone' },
        { status: 400 }
      );
    }

    const cleanOrderNumber = orderNumber.trim();
    const cleanContact = emailOrPhone.trim().toLowerCase();

    const order = await prisma.order.findFirst({
      where: {
        orderNumber: { equals: cleanOrderNumber },
        OR: [
          { guestEmail: { contains: cleanContact } },
          { guestPhone: { contains: cleanContact } },
          { shippingPhone: { contains: cleanContact } },
          { customer: { email: { contains: cleanContact } } },
        ],
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: 'No matching order found with these details. Please check and try again.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error('Error tracking order:', error);
    return NextResponse.json({ success: false, error: 'Tracking service error' }, { status: 500 });
  }
}
