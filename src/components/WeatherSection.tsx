import { getTranslations } from 'next-intl/server';
import { forecastUrl, forecastCopy } from '@/lib/weather';

export default async function WeatherSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'weather' });
  const copy = forecastCopy[locale as keyof typeof forecastCopy] ?? forecastCopy.nl;

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{t('title')}</h2>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <a href={forecastUrl} rel="noreferrer" className="underline underline-offset-4">{copy.link}</a>
      </div>
    </section>
  );
}
