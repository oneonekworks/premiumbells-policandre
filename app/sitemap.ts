import type {MetadataRoute} from 'next';
import {postPath} from '@/components/blog/byline-card';
import {languages, localizedHref, type Lang} from '@/lib/i18n/routing';
import {defaultVariants, servicePath} from '@/lib/services';
import {site} from '@/lib/site';
import {categoryPath, projectPath} from '@/sanity/portfolio-routes';
import {getSitemapContent} from '@/sanity/sitemap';

/** The canonical address of every published page of one language. */
async function entries(lang: Lang): Promise<MetadataRoute.Sitemap> {
  const {home, services, categories, projects, posts} = await getSitemapContent(lang);
  const pages: [path: string, updated: string][] = [
    ...(home ? [['/', home._updatedAt] as [string, string]] : []),
    // A parent that shows its default variant (Clopote) shares that variant's address.
    ...services.filter(({slug}) => slug && !defaultVariants[slug])
      .map(({parentSlug, slug, _updatedAt}): [string, string] => [servicePath(parentSlug, slug!), _updatedAt]),
    ...categories.map(({slug, _updatedAt}): [string, string] => [categoryPath(slug!), _updatedAt]),
    ...projects.filter(({categorySlug}) => categorySlug)
      .map(({categorySlug, slug, _updatedAt}): [string, string] => [projectPath(categorySlug!, slug!), _updatedAt]),
    ...(posts.length ? [['/blog', posts.map((post) => post._updatedAt).sort().at(-1)!] as [string, string]] : []),
    ...posts.map(({slug, _updatedAt}): [string, string] => [postPath(slug!), _updatedAt]),
  ];
  return pages.map(([path, lastModified]) => ({url: new URL(localizedHref(lang, path), site.url).href, lastModified}));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const live = site.english ? languages : languages.filter((lang) => lang === 'ro');
  return (await Promise.all(live.map(entries))).flat();
}
