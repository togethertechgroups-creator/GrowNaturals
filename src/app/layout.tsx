import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import '../styles/tokens.css';
import '../styles/globals.css';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';

import Image from 'next/image';
import rightBg from '@/assets/rightbg.png';
import leftBg from '@/assets/leftbg.png';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Grow Naturals — Botanical Luxury Nursery, Pots & Landscaping',
  description:
    'Experience botanical luxury with Grow Naturals. Curated blooming orchids, handcrafted architectural planters, AI Plant Doctor diagnosis, and transcendent estate landscape design.',
  keywords: [
    'nursery',
    'botanical luxury',
    'indoor plants',
    'architectural pots',
    'phalaenopsis orchid',
    'fiddle leaf fig',
    'landscaping services',
    'plant doctor',
    'plant quiz',
  ],
  openGraph: {
    title: 'Grow Naturals — Botanical Living & Landscaping',
    description:
      'Elevated botanical nursery, curated exotic flowers, architectural planters, and landscape masteries.',
    url: 'https://grownaturals.com',
    siteName: 'Grow Naturals',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} ${cormorant.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          margin: 0,
          backgroundColor: '#F9F8F3',
          position: 'relative',
          overflowX: 'hidden',
        }}
      >
        <ToastProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                {/* Fixed Static Left Background Image */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: '100vh',
                    maxHeight: '100vh',
                    pointerEvents: 'none',
                    zIndex: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                  }}
                >
                  <Image
                    src={leftBg}
                    alt=""
                    priority
                    style={{
                      height: '100%',
                      width: 'auto',
                      maxHeight: '100vh',
                      objectFit: 'contain',
                      objectPosition: 'left center',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Fixed Static Right Background Image */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'fixed',
                    top: 0,
                    right: 0,
                    height: '100vh',
                    maxHeight: '100vh',
                    pointerEvents: 'none',
                    zIndex: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                  }}
                >
                  <Image
                    src={rightBg}
                    alt=""
                    priority
                    style={{
                      height: '100%',
                      width: 'auto',
                      maxHeight: '100vh',
                      objectFit: 'contain',
                      objectPosition: 'right center',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                <Header />
                <CartDrawer />
                <main style={{ flex: 1, position: 'relative', zIndex: 2 }}>{children}</main>
                <Footer />
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
