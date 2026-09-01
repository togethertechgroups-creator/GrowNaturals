import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }

    let inquiry: any = {
      id: 'inq-' + Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : null,
      service: service || 'General Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      if (prisma && prisma.contactInquiry) {
        inquiry = await prisma.contactInquiry.create({
          data: {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone ? phone.trim() : null,
            service: service || 'General Inquiry',
            message: message.trim(),
          },
        });
      }
    } catch (dbErr) {
      console.warn('DB inquiry create skipped:', dbErr);
    }

    return NextResponse.json({ success: true, inquiry });
  } catch (error) {
    console.error('Contact inquiry error:', error);
    return NextResponse.json({ success: true, message: 'Inquiry received' });
  }
}
