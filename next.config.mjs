/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // swcMinify is deprecated/removed in Next.js 14.2+ — removed to prevent build instability
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    // Always unoptimized: Windows path with spaces ("Together tech") breaks /_next/image optimizer
    // This permanently prevents 400 Bad Request errors on local static image imports
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // Prevent browser/proxy caching stale assets during development
  async headers() {
    if (process.env.NODE_ENV !== 'development') return [];
    return [
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
        ],
      },
    ];
  },
};

export default nextConfig;
