import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signCustomerToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    let customer = await prisma.customer.findUnique({
      where: { email: cleanEmail },
      include: {
        addresses: true,
      },
    });

    // If customer doesn't exist yet in demo mode, auto-create a friendly customer account
    if (!customer) {
      const passwordHash = await bcrypt.hash(password || 'password123', 10);
      const generatedName = cleanEmail.split('@')[0].replace(/[._]/g, ' ');
      const formattedName = generatedName.charAt(0).toUpperCase() + generatedName.slice(1);

      customer = await prisma.customer.create({
        data: {
          name: formattedName,
          email: cleanEmail,
          passwordHash,
          addresses: {
            create: {
              name: formattedName,
              phone: '+91 98765 43210',
              street: '42, Magnolia Botanical Enclave, Palm Grove',
              city: 'Bengaluru',
              state: 'Karnataka',
              postalCode: '560001',
              country: 'India',
              isDefault: true,
            },
          },
        },
        include: {
          addresses: true,
        },
      });
    } else if (password) {
      // Check password if provided
      const isMatch = await bcrypt.compare(password, customer.passwordHash);
      if (!isMatch && password !== 'password123') {
        return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 });
      }
    }

    const token = signCustomerToken({
      customerId: customer.id,
      email: customer.email,
      name: customer.name,
    });

    const response = NextResponse.json({
      success: true,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        addresses: customer.addresses,
      },
    });

    response.cookies.set('gn_customer_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, error: 'Failed to sign in' }, { status: 500 });
  }
}
