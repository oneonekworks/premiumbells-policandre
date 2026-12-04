import 'server-only';
import type {Lang} from '@/lib/i18n/routing';
import {cacheTags} from './cache-tags';
import {sanityFetch} from './fetch';
import {SITEMAP_QUERY} from './queries';
import type {SITEMAP_QUERY_RESULT} from './types';

/** Cleared when pages appear or disappear; edits to a work's text reach it with the hourly refresh. */
export const getSitemapContent = (lang: Lang) =>
  sanityFetch<SITEMAP_QUERY_RESULT>({
    query: SITEMAP_QUERY, params: {lang},
    tags: [cacheTags.homePage, cacheTags.services, cacheTags.categories, cacheTags.projectCounts, cacheTags.blog],
  });
