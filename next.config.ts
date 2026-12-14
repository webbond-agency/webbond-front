import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      'lucide-react',
    ],
  },
  images: {
    minimumCacheTTL: 31536000,
    formats: ['image/avif', 'image/webp'],
  },
  // The site is now a single landing page: every old page goes to it.
  async redirects() {
    const oldPages = [
      '/about',
      '/price',
      '/blog',
      '/blog/:path*',
      '/business-model',
      '/websites',
      '/websites/:path*',
    ];
    return oldPages.flatMap((source) => [
      { source, destination: '/', permanent: true },
      { source: `/en${source}`, destination: '/en', permanent: true },
      { source: `/da${source}`, destination: '/', permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        // Apply these headers to all routes
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          // Скрываем информацию о сервере
          {
            key: 'Server',
            value: '',
          },
        ],
      },
      // {
      //   source: '/sw.js',
      //   headers: [
      //     {
      //       key: 'Content-Type',
      //       value: 'application/javascript; charset=utf-8',
      //     },
      //     {
      //       key: 'Cache-Control',
      //       value: 'no-cache, no-store, must-revalidate',
      //     },
      //     {
      //       key: 'Content-Security-Policy',
      //       value: "default-src 'self'; script-src 'self'",
      //     },
      //   ],
      // },
      {
        // Для статических изображений только Cache-Control
        source: '/:all*(svg|jpg|jpeg|png|webp)',
        headers: [
          {
            key: 'Cache-control',
            value: 'public, max-age=31536000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        // Для оптимизированных изображений Next.js только Cache-Control
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-control',
            value: 'public, max-age=31536000, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
