import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createRazorpayOrder } from '@/services/payment/razorpay';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerId,
      guestName,
      guestEmail,
      guestPhone,
      shippingAddress,
      items,
      subtotal,
      shippingFee,
      discountAmount,
      totalAmount,
      paymentMethod = 'RAZORPAY',
    } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ success: false, error: 'No items in order' }, { status: 400 });
    }

    if (!shippingAddress || !shippingAddress.name || !shippingAddress.street || !shippingAddress.city) {
      return NextResponse.json({ success: false, error: 'Incomplete shipping address' }, { status: 400 });
    }

    // Generate readable order number
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `GN-${new Date().getFullYear()}-${randomSuffix}`;

    // Create Razorpay Order
    const rzpOrder = await createRazorpayOrder({
      amount: totalAmount,
      receipt: orderNumber,
      notes: {
        customerEmail: guestEmail || customerId || 'guest',
        orderNumber,
      },
    });

    // Save initial order in Prisma database
    const dbOrder = await prisma.order.create({
      data: {
        orderNumber,
        customerId: customerId || null,
        guestName: guestName || null,
        guestEmail: guestEmail || null,
        guestPhone: guestPhone || null,
        shippingName: shippingAddress.name,
        shippingPhone: shippingAddress.phone,
        shippingStreet: shippingAddress.street,
        shippingCity: shippingAddress.city,
        shippingState: shippingAddress.state,
        shippingPostalCode: shippingAddress.postalCode,
        shippingCountry: shippingAddress.country || 'India',
        subtotal: parseFloat(subtotal),
        shippingFee: parseFloat(shippingFee),
        discountAmount: parseFloat(discountAmount || 0),
        totalAmount: parseFloat(totalAmount),
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
        razorpayOrderId: rzpOrder.orderId,
        orderStatus: 'PLACED',
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            variantId: item.variantId || null,
            name: item.product?.name || item.name,
            price: parseFloat(item.price),
            quantity: parseInt(item.quantity, 10),
            image: item.product?.images ? JSON.parse(item.product.images)[0] : null,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json({
      success: true,
      order: dbOrder,
      razorpay: {
        orderId: rzpOrder.orderId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        key: rzpOrder.key,
      },
    });
  } catch (error) {
    console.error('Error creating checkout order:', error);
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 500 });
  }
}
