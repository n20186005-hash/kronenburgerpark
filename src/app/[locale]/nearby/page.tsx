import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildSectionMetadata } from '@/lib/i18n-seo';
import { nearbyDisplayName, nearbyGroups, nearbyText } from '@/lib/nearby';

import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const copy = nearbyText(locale);
  return buildSectionMetadata(locale, 'nearby', copy.title, copy.intro);
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = nearbyText(locale);
  return (
    <>
      <Header />
      <main className="[overflow-wrap:anywhere]">
        <section className="px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20" style={{ background: '#234830' }}>
          <div className="mx-auto max-w-6xl">
            <a href={`/${locale}`}>Kronenburgerpark</a>
            <h1 className="font-display my-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">{copy.title}</h1>
            <p className="max-w-2xl text-lg font-light text-white/90 sm:text-xl">{copy.intro}</p>
          </div>
        </section>
        <div className="section-padding space-y-12">
          {nearbyGroups.map(group => (
            <section key={group.slugs[0]} className="mx-auto max-w-6xl">
              <h2 className="font-display text-3xl font-semibold">{group.title[locale]}</h2>
              <p className="my-4 max-w-3xl">{group.advice[locale]}</p>
              <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.places.map((place) => (
                  <li key={place.slug}>
                    <a className="block h-full overflow-hidden rounded-2xl border"
                      style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                      href={`/${locale}/nearby/${place.slug}`}>
                      {place.photo && <img src={place.photo.path} alt={nearbyDisplayName(place, locale)} loading="lazy" className="aspect-[16/9] w-full object-cover" />}
                      <div className="p-5">
                        <h3 className="font-display text-xl font-semibold">{nearbyDisplayName(place, locale)}</h3>
                        {locale === 'zh' && <p className="mt-1 text-sm" lang="nl">{place.name}</p>}
                        <p className="mt-2">{place.tagline[locale]}</p>
                        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{place.address}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className="mx-auto flex max-w-6xl flex-wrap gap-4 underline">
            <a href={`/${locale}/kruittoren`}>Kruittoren · Kronenburgerpark</a>
            {locale === 'de' && <>
              <a href="/de/altstadt-nijmegen">Rundgang durch die Altstadt</a>
              <a href="/de/sehenswuerdigkeiten-nijmegen">Sehenswürdigkeiten in Nijmegen</a>
            </>}
            {locale === 'nl' && <>
              <a href="/nl/parkeren-kronenburgerpark">Parkeren bij het Kronenburgerpark</a>
              <a href="/nl/dierenweide-kronenburgerpark">Dierenweide in het Kronenburgerpark</a>
            </>}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
