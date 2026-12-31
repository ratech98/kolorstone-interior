
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { KEYWORD_SEO_PAGES } from '@/lib/keyword-seo';

export const dynamic = 'force-static';

const INDEXED_KEYWORD_SLUGS = new Set([
  'interior-designers-in-thanjavur',
  'modular-kitchen-in-thanjavur',
  'bedroom-interior-design-thanjavur',
  'wardrobe-designers-in-thanjavur',
  'tv-unit-designers-thanjavur',
  'false-ceiling-work-in-thanjavur',
  'pooja-room-design-thanjavur',
  'living-room-interior-thanjavur',
  'full-home-interior-thanjavur',
  'turnkey-interior-contractors-thanjavur',
  'office-interior-designers-thanjavur',
  'interior-design-cost-in-thanjavur',
  'interior-designers-in-kumbakonam',
  'interior-designers-in-trichy',
  'interior-designers-in-tiruvarur',
  'interior-designers-in-mayiladuthurai',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.lastUpdated);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE.url,
      lastModified,
    },
    {
      url: `${SITE.url}/projects`,
      lastModified,
    },
    {
      url: `${SITE.url}/about`,
      lastModified,
    },
    {
      url: `${SITE.url}/contact`,
      lastModified,
    },
  ];

  const keywordPages: MetadataRoute.Sitemap =
    KEYWORD_SEO_PAGES
      .filter((entry) => INDEXED_KEYWORD_SLUGS.has(entry.slug))
      .map((entry) => ({
        url: `${SITE.url}/${entry.slug}`,
        lastModified,
      }));

  return [...staticPages, ...keywordPages];
}
