import singleLocalePages from '@/lib/single-locale-pages.json';
import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { nearbyPlaces } from '@/lib/nearby';
import { buildAlternates, buildSingleLocaleAlternates } from '@/lib/i18n-seo';

const PAGES = [
  { suffix: '', changeFrequency: 'daily' as const, priority: 1 },
  { suffix: 'nearby', changeFrequency: 'monthly' as const, priority: 0.8 },
  ...nearbyPlaces.map(({ slug }) => ({ suffix: `nearby/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  { suffix: 'kruittoren', changeFrequency: 'monthly' as const, priority: 0.8 },
  { suffix: 'privacy-policy', changeFrequency: 'monthly' as const, priority: 0.4 },
  { suffix: 'terms-of-service', changeFrequency: 'monthly' as const, priority: 0.4 },
  { suffix: 'cookie-settings', changeFrequency: 'monthly' as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const multilingual = routing.locales.flatMap((locale) =>
    PAGES.map((page) => {
      const { canonical, languages } = buildAlternates(locale, page.suffix);
      return {
        url: canonical,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      };
    })
  );

  const singleLocale = singleLocalePages.map((page) => {
    const { canonical, languages } = buildSingleLocaleAlternates(page.locale, page.suffix);
    return {
      url: canonical,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: page.priority,
      alternates: { languages },
    };
  });

  return [...multilingual, ...singleLocale];
}
