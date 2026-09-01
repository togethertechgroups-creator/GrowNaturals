import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  // Required for ngrok tunnels: prevents ngrok's HTML warning page from
  // intercepting responses, which would break Next.js RSC navigation, images, and API calls.
  response.headers.set('ngrok-skip-browser-warning', 'true');
  return response;
}

export const config = {
  matcher: ['/:path*'],
};
