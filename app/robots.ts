import type {MetadataRoute} from 'next';
import {site} from '@/lib/site';

// Crawling stays allowed before launch: a search engine must be able to open a
// page to see its noindex. Only the live site announces its sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent: '*', allow: '/', disallow: '/api/'},
    ...(site.indexable ? {sitemap: new URL('/sitemap.xml', site.url).href} : {}),
  };
}
