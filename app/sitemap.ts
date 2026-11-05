import type { MetadataRoute } from 'next';
import { getGalleryCollections } from '@/sanity/lib/client';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: '', priority: 1 },
    { path: '/about', priority: 0.8 },
    { path: '/programmes', priority: 0.8 },
    { path: '/pcd2', priority: 0.9 },
    { path: '/join', priority: 0.8 },
    { path: '/teachings', priority: 0.7 },
    { path: '/books', priority: 0.6 },
    { path: '/gallery', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    priority,
  }));

  try {
    const collections = await getGalleryCollections();
    for (const c of collections) {
      entries.push({
        url: `${SITE_URL}/gallery/${c.slug.current}`,
        lastModified: c.date ? new Date(c.date) : now,
        priority: 0.5,
      });
    }
  } catch (error) {
    console.warn('Sitemap: could not load gallery collections', error);
  }

  return entries;
}
