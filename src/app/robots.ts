import type { MetadataRoute } from 'next';
import { getModeFlags, siteUrl } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  // Pre-launch: block everything (brief §42, §44).
  if (!getModeFlags().allowIndexing) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/*/bag', '/*/checkout', '/*/account', '/*/search'] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
