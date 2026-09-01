import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

import Script from 'next/script';

import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Cormorant_Garamond, Outfit } from 'next/font/google';
import '../styles/tokens.css';
import '../styles/globals.css';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CartOfferFloatingDock } from '@/components/cart/CartOfferFloatingDock';



const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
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
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} ${cormorant.variable} ${outfit.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
        <Script
          id="sw-cleanup"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;

                // NGROK FIX: Patch window.fetch so all client-side Next.js RSC payload requests
                // (used for page navigation, buttons, links) carry ngrok-skip-browser-warning.
                // Without this, ngrok returns an HTML warning page instead of RSC JSON,
                // causing the router to silently abort navigation — making all buttons appear broken.
                var origFetch = window.fetch;
                window.fetch = function(input, init) {
                  init = init || {};
                  if (!init.headers) {
                    init.headers = {};
                  }
                  if (typeof Headers !== 'undefined' && init.headers instanceof Headers) {
                    if (!init.headers.has('ngrok-skip-browser-warning')) {
                      init.headers.set('ngrok-skip-browser-warning', 'true');
                    }
                  } else if (Array.isArray(init.headers)) {
                    var hasHeader = init.headers.some(function(h) { return h[0] === 'ngrok-skip-browser-warning'; });
                    if (!hasHeader) init.headers.push(['ngrok-skip-browser-warning', 'true']);
                  } else {
                    if (!init.headers['ngrok-skip-browser-warning']) {
                      init.headers['ngrok-skip-browser-warning'] = 'true';
                    }
                  }
                  return origFetch.call(this, input, init);
                };

                // Unregister all Service Workers to prevent stale cache serving broken assets
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for (var i = 0; i < registrations.length; i++) {
                      registrations[i].unregister();
                    }
                  });
                }
                // Clear ALL Cache API caches
                if ('caches' in window) {
                  caches.keys().then(function(names) {
                    for (var i = 0; i < names.length; i++) {
                      caches.delete(names[i]);
                    }
                  });
                }
              })();
            `,
          }}
        />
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
                <SmoothScroll>
                  <ScrollProgressBar />



                  <Header />
                  <CartDrawer />
                  <CartOfferFloatingDock />
                  <main style={{ flex: 1, position: 'relative', zIndex: 2 }}>{children}</main>
                  <Footer />
                  <ScrollToTop />
                  <WhatsAppButton />
                </SmoothScroll>
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

