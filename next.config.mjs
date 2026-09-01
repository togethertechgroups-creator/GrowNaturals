/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  typescript: {
    // Ignore TypeScript errors during production build on Vercel
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Allow ngrok tunnel to load _next/static dev chunks
  allowedDevOrigins: ['*.ngrok-free.app', '*.ngrok.io'],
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
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
    serverActions: {
      allowedOrigins: ['*'],
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: '*' },
          // Required for ngrok: skip browser warning page on all responses
          { key: 'ngrok-skip-browser-warning', value: 'true' },
        ],
      },
    ];
  },
};

export default nextConfig;
