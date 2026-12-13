import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Admin panel uploads (several AI images per request).
  experimental: { serverActions: { bodySizeLimit: '60mb' } },
  // PREVIEW_SNAPSHOT=1 serves image files directly so a static snapshot can be mirrored.
  images: { formats: ['image/avif', 'image/webp'], unoptimized: process.env.PREVIEW_SNAPSHOT === '1' },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
