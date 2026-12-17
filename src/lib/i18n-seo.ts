import { routing } from '@/i18n/routing';
import { ATTRACTION_FULL_NAME, BASE_URL, HERO_IMAGE_URL } from '@/lib/site-data';

// Single source of truth for language-code / locale metadata mapping.
export const HREFLANG: Record<string, string> = {
  zh: 'zh-CN',
  en: 'en',
  nl: 'nl',
  de: 'de',
};

export const HTML_LANG: Record<string, string> = {
  zh: 'zh-CN',
  en: 'en',
  nl: 'nl',
  de: 'de',
};

export const OG_LOCALE: Record<string, string> = {
  zh: 'zh_CN',
  en: 'en_US',
  nl: 'nl_NL',
  de: 'de_DE',
};

// Absolute URL of `suffix` (no leading slash) under the given locale, e.g.
// pageUrl('nl', 'privacy-policy') => 'https://kronenburgerpark.com/nl/privacy-policy'
export function pageUrl(locale: string, suffix?: string): string {
  return suffix ? `${BASE_URL}/${locale}/${suffix}` : `${BASE_URL}/${locale}`;
}

/**
 * Canonical + hreflang (alternates) for a page, generated from the routing
 * config so every locale always stays in sync. x-default follows the default locale.
 */
export function buildAlternates(locale: string, suffix?: string) {
  const languages: Record<string, string> = {};
  routing.locales.forEach((loc) => {
    languages[HREFLANG[loc] ?? loc] = pageUrl(loc, suffix);
  });
  languages['x-default'] = pageUrl(routing.defaultLocale, suffix);
  return { canonical: pageUrl(locale, suffix), languages };
}

/**
 * Canonical + hreflang for a single-language topic page (e.g. the German
 * Altstadt guide). Only the page's own locale is declared, and x-default
 * points at the same URL to avoid advertising non-existent locale variants.
 */
export function buildSingleLocaleAlternates(locale: string, suffix: string) {
  const url = pageUrl(locale, suffix);
  return {
    canonical: url,
    languages: {
      [HREFLANG[locale] ?? locale]: url,
      'x-default': url,
    },
  };
}

/** Keep landing page metadata off the directory and visitor policy pages. */
export function buildSectionMetadata(locale: string, suffix: string, title: string, description: string) {
  const alternates = buildAlternates(locale, suffix);
  const images = [{ url: HERO_IMAGE_URL, width: 1200, height: 800, alt: ATTRACTION_FULL_NAME }];
  return {
    title,
    description,
    alternates,
    openGraph: {
      title, description, url: alternates.canonical, images,
      siteName: ATTRACTION_FULL_NAME, locale: OG_LOCALE[locale], type: 'website' as const,
    },
    twitter: { card: 'summary_large_image' as const, title, description, images },
  };
}
