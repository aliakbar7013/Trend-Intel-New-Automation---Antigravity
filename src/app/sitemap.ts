import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://trendintel.blog';
  const posts = getAllPosts().map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: post.updatedAt || post.date || '2026-12-10',
  }));

  const staticRoutes = [
    '',
    '/compare',
    '/tools',
    '/tools/wire-fee-calculator',
    '/tools/cd-penalty-calculator',
    '/tools/freelance-tax-calculator',
    '/bank-fees',
    '/credit-cards',
    '/savings-cds',
    '/freelance-tax',
    '/about',
    '/editorial-policy',
    '/financial-disclaimer',
    '/privacy-policy',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: '2026-12-10',
  }));

  return [...staticRoutes, ...posts];
}
