import {defineQuery} from 'next-sanity';

// Every query takes $lang. A document appears only when $lang is in its
// publishedLanguages; image alt text falls back to Romanian, captions do not.
//
// Locale objects are read with explicit select() expressions rather than
// `field[$lang]`: both evaluate the same, but TypeGen types the latter as an
// array filter. Keep the branches in sync with lib/i18n/routing.ts languages.
// Interpolated strings are not literal types, so pass the generated *_RESULT
// type to client.fetch explicitly.
const localized = (field: string) => `select($lang == "en" => ${field}.en, ${field}.ro)`;
const localizedAlt = (field: string) => `select($lang == "en" => coalesce(${field}.en, ${field}.ro), ${field}.ro)`;
const published = `$lang in coalesce(publishedLanguages, ["ro"])`;
const notDraft = `!(_id in path("drafts.**")) && !(_id in path("versions.**"))`;
const publicProject = `_type == "project" && ${notDraft} && ${published} && defined(slug.current)`;
const publicCategory = `_type == "workCategory" && ${notDraft} && ${published} && enabled != false`;
const categorySlug = `select($lang == "en" => slug.en.current, slug.ro.current)`;
const imageFields = `asset, crop, hotspot, "alt": ${localizedAlt('alt')}, "caption": ${localized('caption')},
  "lqip": asset->metadata.lqip, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height`;
const specificationFields = `_key, "label": ${localized('label')}, value, unit`;
const videoFields = `_key, provider, url, "file": file.asset->url, "title": ${localized('title')}, poster{${imageFields}}`;

export const PORTFOLIO_PAGE_QUERY = defineQuery(`
  *[_type == "portfolioPage" && _id == "portfolioPage" && ${published}][0]{
    "title": ${localized('title')}, "intro": ${localized('intro')}
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[${publicCategory} && defined(${categorySlug})] | order(displayOrder asc, _id asc){
    _id, "title": ${localized('title')}, "slug": ${categorySlug}, craft, displayOrder,
    coverImage{${imageFields}},
    "projectCount": count(*[${publicProject} && references(^._id)])
  }
`);

// Matches a slug in any language so a wrong-language URL can redirect.
export const CATEGORY_QUERY = defineQuery(`
  *[${publicCategory} && defined(${categorySlug}) && $slug in [slug.ro.current, slug.en.current]][0]{
    _id, "title": ${localized('title')}, "summary": ${localized('summary')}, "slug": ${categorySlug},
    "slugs": {"ro": slug.ro.current, "en": select("en" in publishedLanguages => slug.en.current)},
    coverImage{${imageFields}},
    seo{"title": ${localized('metaTitle')}, "description": ${localized('metaDescription')}, noIndex, shareImage{${imageFields}}}
  }
`);

// Every card of a category in grid order, read once and cached; the page
// searches, filters and paginates this list (lib/portfolio-filters.ts). The
// slice is only a safety cap.
export const CATEGORY_PROJECTS_QUERY = defineQuery(`
  *[${publicProject} && category._ref == $categoryId]
    | order(coalesce(displayOrder, 1000000) asc, coalesce(featured, false) desc, coalesce(year, 9999) desc, _createdAt desc, _id asc)[0...500]{
      _id, "title": ${localized('title')}, "slug": slug.current, "summary": ${localized('summary')},
      location, year, "displayDate": ${localized('displayDate')}, bellTypes, featured,
      "keySpec": specifications[0]{value, unit, "label": ${localized('label')}},
      coverImage{${imageFields}}
    }
`);

// Every public work for the Works page (v6, V5): the wall, the Hartă view and
// the Project panel's list all filter this one cached read (60 works today).
// `specs` are the values only, for the caption's "what" ("170 și 42 kg").
export const WORKS_QUERY = defineQuery(`
  *[${publicProject} && category->enabled != false && defined(category->slug.ro.current)]
    | order(coalesce(displayOrder, 1000000) asc, coalesce(featured, false) desc, coalesce(year, 0) desc, _createdAt desc, _id asc)[0...500]{
      _id, "title": ${localized('title')}, "slug": slug.current, location, year, bellTypes, featured,
      "categoryId": category._ref,
      "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current),
      "categoryTitle": select($lang == "en" => category->title.en, category->title.ro),
      "craft": category->craft,
      "specs": specifications[]{value, unit, "label": ${localized('label')}},
      coverImage{${imageFields}}
    }
`);

export const PROJECT_QUERY = defineQuery(`
  *[${publicProject} && slug.current == $slug && category._ref == $categoryId][0]{
    _id, "title": ${localized('title')}, "summary": ${localized('summary')}, "body": ${localized('body')},
    location, year, "displayDate": ${localized('displayDate')}, publishedLanguages, bellTypes,
    "category": category->{_id, "title": ${localized('title')}, "slug": ${categorySlug}, craft, "offerLine": ${localized('offerLine')}},
    coverImage{${imageFields}},
    "specifications": specifications[]{${specificationFields}},
    "videos": videos[]{${videoFields}},
    "gallery": gallery[]{_key, ${imageFields}},
    seo{"title": ${localized('metaTitle')}, "description": ${localized('metaDescription')}, noIndex, shareImage{${imageFields}}}
  }
`);

// Services (Phase 6). Hidden services and variants of a hidden or unpublished
// parent are not public. Slugs are per language; English needs "en" in
// publishedLanguages like every other document.
const serviceSlug = `select($lang == "en" => slug.en.current, slug.ro.current)`;
const publicService = `_type == "service" && ${notDraft} && ${published} && status == "active" && defined(${serviceSlug})
  && (!defined(parent) || (parent->status == "active" && $lang in coalesce(parent->publishedLanguages, ["ro"])))`;
const serviceSlugs = `{"ro": slug.ro.current, "en": select("en" in publishedLanguages => slug.en.current)}`;

// Phase 7: global content, the home page and the blog.
// Singletons are read by their fixed published ID, so drafts never match.
// Labels and short texts fall back to Romanian where the site shows them on
// an English page whose own document is published in English.
const fallback = localizedAlt;

// A link (`siteLink`): the site builds the address from `kind` and the
// target's slugs, and drops a link whose target is not public in $lang.
const linkFields = `_key, kind, page, url, "label": ${fallback('label')},
  "target": document->{
    _type, status, language, publishedLanguages,
    "slug": select(_type in ["service", "workCategory"] => ${serviceSlug}, slug.current),
    "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current),
    "parentStatus": parent->status,
    "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current)
  }`;
// Every public service and variant for the overview; the page builds the tree.
export const SERVICES_QUERY = defineQuery(`
  *[${publicService}] | order(displayOrder asc, _id asc){
    _id, "title": ${localized('title')}, "slug": ${serviceSlug}, "parentId": parent._ref,
    "cardLabel": ${localized('cardLabel')}, "summary": ${localized('summary')},
    coverImage{${imageFields}}
  }
`);

// A top-level service ($parentSlug null) or a variant under $parentSlug.
// Either slug may be in any language so a wrong-language URL can redirect.
export const SERVICE_QUERY = defineQuery(`
  *[${publicService} && $slug in [slug.ro.current, slug.en.current]
    && select(defined($parentSlug) => $parentSlug in [parent->slug.ro.current, parent->slug.en.current], !defined(parent))][0]{
    _id, "title": ${localized('title')}, "slug": ${serviceSlug}, "slugs": ${serviceSlugs}, publishedLanguages,
    "cardLabel": ${localized('cardLabel')}, "summary": ${localized('summary')}, "body": ${localized('body')},
    "shortName": ${localized('shortName')}, "heroPlace": ${localized('heroPlace')},
    "heroFacts": heroFacts[]{_key, "figure": ${localized('figure')}, "line": ${localized('line')}},
    "heroInsets": heroInsets[]{_key, image{${imageFields}}, "title": ${localized('title')}, "line": ${localized('line')}},
    coverImage{${imageFields}},
    "parent": parent->{_id, "title": ${localized('title')}, "slug": ${serviceSlug}, "slugs": ${serviceSlugs}},
    "variants": *[${publicService} && parent._ref == ^._id] | order(displayOrder asc, _id asc){
      _id, "title": ${localized('title')}, "slug": ${serviceSlug}, "slugs": ${serviceSlugs},
      "cardLabel": ${localized('cardLabel')}, "summary": ${localized('summary')}, coverImage{${imageFields}}
    },
    "relatedCategory": *[${publicCategory} && _id == ^.relatedCategory._ref][0]{_id, "title": ${localized('title')}, "slug": ${categorySlug}},
    "sections": sections[]{
      _key, _type, "heading": ${localized('heading')},
      _type == "sectionGallery" => {presentation, "images": images[]{_key, ${imageFields}}},
      _type == "sectionSteps" => {"steps": steps[]{
        _key, "title": ${localized('title')}, "text": ${localized('text')}, "images": images[]{_key, ${imageFields}}
      }},
      _type == "sectionModels" => {"models": models[]{
        _key, "title": ${localized('title')}, "description": ${localized('description')}, anchorId,
        cover{${imageFields}}, "gallery": gallery[]{_key, ${imageFields}},
        "specifications": specifications[]{${specificationFields}}
      }},
      _type == "sectionBellSizes" => {
        "rows": rows[]{_key, weightKg, diameterCm, heightCm, note}, "footnote": ${localized('note')},
        "groupNotes": groupNotes{"upTo100": ${localized('upTo100')}, "upTo1000": ${localized('upTo1000')}, "upTo5000": ${localized('upTo5000')}, "over5000": ${localized('over5000')}}
      },
      _type == "sectionBellSets" => {"sets": sets[]{
        _key, "title": ${localized('title')}, weightsKg, withElectronicRinger,
        "description": ${localized('description')}, "audio": audio.asset->url
      }},
      _type == "sectionVideos" => {"videos": videos[]{${videoFields}}},
      _type == "sectionCatalogue" => {families},
      _type == "sectionIncluded" => {
        "items": items[]{_key, "title": ${localized('title')}, "text": ${localized('text')}},
        "sentence": ${localized('sentence')}, "link": link{${linkFields}}
      },
      _type == "sectionBeforeAfter" => {"items": items[]{_key, before{${imageFields}}, after{${imageFields}}, "label": ${localized('label')}, layout}},
      _type == "sectionStages" => {
        "church": ${localized('church')}, "place": ${localized('place')}, date,
        "items": items[]{_key, "title": ${localized('title')}, "text": ${localized('text')}, "images": images[]{_key, ${imageFields}}}
      },
      _type == "sectionSystem" => {"items": items[]{_key, "name": ${localized('name')}, code, "text": ${localized('text')}, image{${imageFields}}, optional}},
      _type == "sectionFacts" => {"items": items[]{_key, "value": ${localized('value')}, "label": ${localized('label')}}, "fullList": fullList[]{"text": ${localized('@')}}},
      _type == "sectionKit" => {"items": items[]{_key, "name": ${localized('name')}, image{${imageFields}}}},
      _type == "sectionRelated" => {"items": items[]{_key, "question": ${localized('question')}, "why": ${localized('why')},
        "service": service->{_id, "public": ${publicService}, "title": ${localized('title')}, "shortName": ${localized('shortName')}, "slug": ${serviceSlug},
          "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current), coverImage{${imageFields}}}}},
      _type == "sectionCta" => {"text": ${localized('text')}, "label": ${localized('label')}, contact, href}
    },
    seo{"title": ${localized('metaTitle')}, "description": ${localized('metaDescription')}, noIndex, shareImage{${imageFields}}}
  }
`);

export const CATALOG_QUERY = defineQuery(`
  *[_type == "catalogItem" && ${notDraft} && ${published} && family in $families && defined(image.asset)]
    | order(displayOrder asc, _id asc){
      _id, family, "title": ${localized('title')}, "number": number, "summary": ${localized('summary')},
      levels, candles, heightCm, diameterCm, widthCm, depthCm, weightKg, madeToOrder, anchorIds, "slug": slug.current,
      image{${imageFields}}, "gallery": gallery[]{_key, ${imageFields}},
      "variants": variants[]{_key, finish, referenceCode},
      "specifications": specifications[]{${specificationFields}}
    }
`);

const seoFields = `seo{"title": ${localized('metaTitle')}, "description": ${localized('metaDescription')}, noIndex, shareImage{${imageFields}}}`;

export const SITE_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0]{
    name, legalName, cui, registration, registryUrl, email, "phone": phone{display, e164},
    "address": ${localized('address')}, "tagline": ${fallback('tagline')},
    "social": social[]{_key, network, url},
    "responseTime": ${localized('responseTime')},
    "credit": credit{"text": ${localized('text')}, name, url},
    "showroom": showroom{town, street, postcode, mapsUrl, wazeUrl, photo{${imageFields}}},
    "partnersLink": partnersLink{${linkFields}},
    "seo": defaultSeo{"title": ${localized('metaTitle')}, "description": ${localized('metaDescription')}, shareImage{${imageFields}}}
  },
  "navigation": *[_id == "navigation" && ${published}][0]{
    "header": header[]{${linkFields}},
    showSubmenus,
    "footerGroups": footerGroups[]{_key, "heading": ${localized('heading')}, "links": links[]{${linkFields}}}
  }
}`);

const blogPostFields = `_id, title, "slug": slug.current, kind, publishedAt, excerpt, cover{${imageFields}}`;
const blogCardFields = `${blogPostFields}, "textLength": length(pt::text(body)),
  "author": author->{name, "role": ${fallback('role')}, portrait{${imageFields}}}`;
const publicPost = `_type == "blogPost" && ${notDraft} && language == $lang && defined(slug.current) && defined(publishedAt)`;

// The redesigned home page (v5.10). Card services and slice services are
// projected with `public` so hidden or unpublished ones can be dropped in code
// (abroadWorks: the map story needs a photo pin per country abroad, even
// when those works are older)
// without losing the editor's order. Figures and the map read every public
// project (60 today; small).
const homeServiceFields = `_id, "public": ${publicService}, "title": ${localized('title')}, "slug": ${serviceSlug},
  "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current), "cardLabel": ${localized('cardLabel')},
  "shortName": ${localized('shortName')}, coverImage{${imageFields}}, homeCardImage{${imageFields}}`;
const homeProjectFields = `_id, "title": ${localized('title')}, "slug": slug.current, location, year,
  "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current), "keySpec": specifications[0]{value, unit, "label": ${localized('label')}},
  "categoryTitle": select($lang == "en" => category->title.en, category->title.ro), "craft": category->craft, featured,
  coverImage{${imageFields}}`;

export const HOME_QUERY = defineQuery(`
  *[_id == "homePage" && _type == "homePage" && ${published}][0]{
    publishedLanguages,
    "places": *[${publicProject}]{_id, "country": location.country, "county": location.county, "locality": location.locality},
    hero{
      "badge": badge{${linkFields}},
      "title": ${localized('title')}, "tagline": ${localized('tagline')}, "highlight": ${localized('highlight')},
      image{${imageFields}},
      "primaryCta": primaryCta{${linkFields}}, "secondaryCta": secondaryCta{${linkFields}},
      "figures": figures[]{_key, source, value, "label": ${localized('label')}},
      "slices": slices[]{_key, image{${imageFields}}, "line": ${localized('line')}, "service": service->{${homeServiceFields}}}
    },
    services{enabled, "heading": ${localized('heading')}, "lead": ${localized('lead')}, "groups": groups[]{
      _key, "title": ${localized('title')}, "facts": ${localized('facts')}, "services": services[]->{${homeServiceFields}}
    }},
    catalogues{enabled, "heading": ${localized('heading')}},
    works{enabled, "heading": ${localized('heading')}, "lead": ${localized('lead')}, "projects": projects[]->{"public": ${publicProject}, ${homeProjectFields}}},
    "latestWorks": *[${publicProject}] | order(coalesce(featured, false) desc, coalesce(year, 0) desc, _createdAt desc)[0...12]{${homeProjectFields}},
    "abroadWorks": *[${publicProject} && location.country != "RO" && defined(coverImage.asset)]
      | order(coalesce(featured, false) desc, coalesce(year, 0) desc, _createdAt desc){${homeProjectFields}},
    testimonial{enabled, "testimonial": testimonial->{
      _id, "quote": ${fallback('quote')}, name, "role": ${fallback('role')}, "context": ${fallback('context')}, date,
      portrait{${imageFields}}
    }},
    audio{enabled, "link": link{${linkFields}}, "recording": recording->{
      _id, "title": ${fallback('title')}, "context": ${fallback('context')},
      durationSeconds, waveform, "url": audio.asset->url, "mimeType": audio.asset->mimeType, artwork{${imageFields}}
    }},
    blog{enabled, "heading": ${localized('heading')}, "intro": ${localized('intro')}, "postIds": posts[]._ref},
    about{
      enabled, "heading": ${localized('heading')}, "lead": ${localized('lead')},
      "points": points[]{_key, "key": ${localized('key')}, "text": ${localized('text')}},
      poster{${imageFields}}, video{${videoFields}}, "videoCaption": ${localized('videoCaption')},
      "statement": statement->{
        _id, "quote": ${fallback('quote')}, "shortQuote": ${fallback('shortQuote')}, name, "role": ${fallback('role')},
        "context": ${fallback('context')}, portrait{${imageFields}}
      },
      "cta": cta{${linkFields}}
    },
    ${seoFields}
  }
`);

// Every page search engines may list in $lang (app/sitemap.ts).
export const SITEMAP_QUERY = defineQuery(`{
  "home": *[_id == "homePage" && _type == "homePage" && ${published} && seo.noIndex != true][0]{_updatedAt},
  "services": *[${publicService} && seo.noIndex != true] | order(displayOrder asc, _id asc){
    _updatedAt, "slug": ${serviceSlug}, "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current)
  },
  "categories": *[${publicCategory} && defined(${categorySlug}) && seo.noIndex != true] | order(displayOrder asc, _id asc){
    _updatedAt, "slug": ${categorySlug}
  },
  "projects": *[${publicProject} && seo.noIndex != true && category->enabled != false
    && $lang in coalesce(category->publishedLanguages, ["ro"])] | order(_updatedAt desc, _id asc){
    _updatedAt, "slug": slug.current, "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current)
  },
  "posts": *[${publicPost} && seo.noIndex != true] | order(publishedAt desc, _id asc){_updatedAt, "slug": slug.current}
}`);

// Every published catalogue with a file, unless switched off in the Studio ("Afișat pe site",
// stored as `reviewed`; until 2026-12-03 it was the page-by-page no-prices check).
export const CATALOG_DOWNLOADS_QUERY = defineQuery(`
  *[_type == "catalogDownload" && ${notDraft} && reviewed != false && defined(file.asset)] | order(displayOrder asc, _id asc){
    _id, "title": ${fallback('title')}, edition, language, cover{${imageFields}},
    "url": file.asset->url, "size": file.asset->size
  }
`);

// Every public post in $lang, newest first; the listing, the home teaser
// and "Citiți și" take what they need from it (there are few posts). `story`
// is the Blog's featured story preview (highlights, two insets, a film).
export const BLOG_POSTS_QUERY = defineQuery(`
  *[${publicPost}] | order(publishedAt desc, _id asc){${blogCardFields},
    "story": story{
      "highlights": highlights[]{_key, figure, line},
      "insets": insetPhotos[]{_key, image{${imageFields}}, title, line},
      "video": featuredVideo{${videoFields}}
    }
  }
`);

// Body blocks are projected field by field (no spreads); internal links
// carry what the site needs to build the address.
export const BLOG_POST_QUERY = defineQuery(`
  *[${publicPost} && slug.current == $slug][0]{
    ${blogPostFields},
    "textLength": length(pt::text(body)),
    "author": author->{name, "role": ${fallback('role')}, portrait{${imageFields}}},
    "source": source{text, url},
    "body": body[]{
      _key, _type,
      _type == "block" => {
        style, listItem, level,
        "children": children[]{_key, _type, text, marks},
        "markDefs": markDefs[]{_key, _type, href, "target": reference->{
          _type, status, language, publishedLanguages, "slug": select(_type == "service" => ${serviceSlug}, slug.current),
          "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current),
          "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current)
        }}
      },
      _type == "imageWithMetadata" => {${imageFields}},
      _type == "articleGallery" => {"images": images[]{_key, ${imageFields}}},
      _type == "video" => {provider, url, "file": file.asset->url, "title": ${localized('title')}, poster{${imageFields}}},
      _type == "articleAudio" => {title, "url": file.asset->url}
    },
    "translations": *[_type == "blogPost" && ${notDraft} && defined(slug.current)
      && (_id == ^.translationOf._ref || translationOf._ref == ^._id)]{language, "slug": slug.current},
    "relatedProjects": *[${publicProject} && _id in ^.relatedProjects[]._ref] | order(year desc, _id asc){
      _id, "title": ${localized('title')}, "slug": slug.current, year, "displayDate": ${localized('displayDate')}, location,
      "keySpec": specifications[0]{value, unit, "label": ${localized('label')}},
      "categorySlug": select($lang == "en" => category->slug.en.current, category->slug.ro.current), "craft": category->craft,
      coverImage{${imageFields}}
    },
    "relatedServices": *[${publicService} && _id in ^.relatedServices[]._ref] | order(displayOrder asc, _id asc){
      _id, "title": ${localized('title')}, "slug": ${serviceSlug},
      "parentSlug": select($lang == "en" => parent->slug.en.current, parent->slug.ro.current),
      "cardLabel": ${localized('cardLabel')}, coverImage{${imageFields}}
    },
    ${seoFields}
  }
`);

