import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildAlternates } from '@/lib/i18n-seo';
import { nearbyConnections, nearbyDisplayName, nearbyPlaces, nearbyText, placeMap } from '@/lib/nearby';
import { managementText, nearbyEditorial, operatorName } from '@/lib/nearby-editorial';
import { practicalQuestion, visitGuide } from '@/lib/nearby-visit';
import { featuredVisitNotes } from '@/lib/nearby-featured';
import routes from '@/lib/nearby-routes.json';
import type { Locale } from '@/i18n/routing';

function detailsFor(slug: string) {
  return routes[slug as keyof typeof routes];
}

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  const name = nearbyDisplayName(place, locale);
  const title = `${name} – ${place.tagline[locale]}`;
  const description = place.description[locale];
  const alternates = buildAlternates(locale, `nearby/${slug}`);
  const images = place.photo ? [place.photo.path] : [];
  return {
    title, description, alternates,
    openGraph: { title, description, url: alternates.canonical, images },
    twitter: { title, description, images },
  };
}

export default async function PlacePage({ params }: Props) {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();

  setRequestLocale(locale);
  const name = nearbyDisplayName(place, locale);
  const visitStop = detailsFor(slug).stop[locale];
  const copy = nearbyText(locale);
  const kind = place.kind as keyof typeof copy.kinds;
  const mapAddress = place.mapAddress ?? place.address;
  const notes = featuredVisitNotes[slug];
  const map = placeMap(place.name, `${mapAddress}, Netherlands`);
  const editorial = nearbyEditorial(locale);
  const faq = place.faq[locale];
  const guide = visitGuide(place, locale, copy.hours[kind]);
  const { t } = guide;
  const directions = new URL('https://www.google.com/maps/dir/');
  const walkFromStation = ['center', 'river', 'station'].includes(place.area) && place.address.endsWith(', Nijmegen');
  directions.search = new URLSearchParams({
    api: '1',
    origin: 'Station Nijmegen, Stationsplein, Nijmegen',
    destination: new URL(map).searchParams.get('query') ?? mapAddress,
    travelmode: walkFromStation ? 'walking' : 'transit',
  }).toString();
  const connections = nearbyConnections(slug);
  const minutes = new Intl.NumberFormat(locale, { style: 'unit', unit: 'minute', unitDisplay: 'long' });
  const localWalk = new URL('https://www.google.com/maps/dir/');
  localWalk.search = new URLSearchParams({
    api: '1',
    origin: place.approach,
    destination: new URL(map).searchParams.get('query') ?? mapAddress,
    travelmode: 'walking',
  }).toString();

  const firstStopQuestion = {
    en: 'What should I visit first after arriving?',
    nl: 'Wat bekijk ik als eerste na aankomst?',
    de: 'Was schaue ich mir nach der Ankunft zuerst an?',
    zh: '到了以后从哪里开始逛？',
  }[locale];
  const transport = notes?.transport[locale] ?? (walkFromStation ? copy.walk : copy.regional);
  const extraQuestion = practicalQuestion(slug, locale);
  const questions: { question: string; answer: string; href?: string; label?: string }[] = [
    { question: editorial.hoursQuestion, answer: guide.hours, href: guide.hoursUrl, label: t.programme },
    faq,
    { question: editorial.startQuestion, answer: place.approach, href: mapAddress === place.approach ? map : localWalk.href, label: copy.maps },
    { question: editorial.ticketQuestion, answer: guide.ticket, href: guide.ticketUrl, label: t.prices },
    { question: editorial.timeQuestion, answer: guide.duration },
    { question: firstStopQuestion, answer: visitStop },
    { question: editorial.photoQuestion, answer: place.viewpoint[locale] },
    ...(notes ? [{ question: notes.faq.question[locale], answer: notes.faq.answer[locale] }] : []),
    ...(extraQuestion ? [extraQuestion] : []),
  ];

  return (
    <>
      <Header />
      <main className="[overflow-wrap:anywhere]">
        <section className="relative isolate overflow-hidden text-white" style={{ background: '#234830' }}>
          {place.photo && <img src={place.photo.path} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
          <div className="absolute inset-0 -z-10" style={{ background: 'var(--hero-overlay)' }} />
          <div className="mx-auto flex min-h-[65svh] max-w-6xl flex-col justify-end px-4 pb-14 pt-32 sm:px-6 sm:pb-20">
            <a className="self-start underline underline-offset-4" href={`/${locale}/nearby`}>{copy.title}</a>
            <p className="mt-6 text-sm">{copy.kinds[kind]}</p>
            <h1 className="font-display mt-1 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">{name}</h1>
            {locale === 'zh' && <p className="mt-1 text-sm text-white/90">{place.name}</p>}
            <p className="mt-3 max-w-2xl text-lg font-light text-white/90 sm:text-xl">{place.tagline[locale]}</p>
            <p className="mt-3">{place.address}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/90">
              <a href="#hours" className="underline underline-offset-4">{t.hours}</a>
              <a href="#reviews" className="underline underline-offset-4">{t.rating}</a>
            </div>
            <a className="mt-5 self-start rounded-full bg-white/15 px-5 py-2.5 font-semibold text-white backdrop-blur-sm hover:bg-white/25" href={map} aria-label={`${copy.maps} · ${name}`}>{copy.maps}</a>
          </div>
        </section>
        <div className="section-padding">
          <article className="mx-auto max-w-4xl space-y-8">
            <section>
              <h2 className="font-display mb-3 text-3xl font-semibold">{t.intro} · {name}</h2>
              <p className="leading-relaxed">{place.description[locale]}</p>
            </section>
            <section className="rounded-2xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <h2 className="font-display mb-3 text-2xl font-semibold">{editorial.advice}</h2>
              <p><strong>{t.time}</strong> · {guide.duration}</p>
              <p className="mt-2">{notes?.advice[locale] ?? guide.planning}</p>
            </section>
            {notes && (
              <section>
                <h2 className="font-display mb-3 text-2xl font-semibold">{t.highlights}</h2>
                <p>{notes.highlights[locale]}</p>
              </section>
            )}
            <section className="rounded-2xl px-5 py-7 sm:px-8" style={{ background: 'var(--bg-secondary)' }}>
              <h2 className="font-display text-3xl font-semibold">{editorial.about} {name}</h2>
              <div className="mt-4 h-0.5 w-12" style={{ background: 'var(--accent)' }} />
              <p className="mt-4 max-w-3xl leading-relaxed">{notes?.about[locale] ?? managementText(locale, slug, place.operator)}</p>
              <a href={place.source} className="mt-3 inline-block text-sm underline underline-offset-4">{copy.source}</a>
            </section>
            <section className="rounded-2xl border p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <h2 className="font-display mb-4 text-2xl font-semibold">{editorial.details}</h2>
              <table className="w-full text-left text-sm">
                <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                  {[
                    [t.name, name],
                    [t.type, copy.kinds[kind]],
                    [copy.location, place.address],
                    ...(place.approach !== place.address ? [[editorial.arrival, place.approach]] : []),
                    [copy.operator, operatorName(locale, place.operator)],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row" className="py-3 pr-3 align-top font-semibold">{label}</th>
                      <td className="py-3 align-top">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-5 flex flex-col items-start gap-2 text-sm">
                <a href={place.source} className="underline underline-offset-4">{copy.source}</a>
                <a href={map} className="underline underline-offset-4">{copy.maps}</a>
              </div>
            </section>
            <section id="hours" className="scroll-mt-20">
              <h2 className="font-display mb-3 text-2xl font-semibold">{t.hours}</h2>
              <p>{guide.hours}</p>
              {guide.hoursUrl && <a href={guide.hoursUrl} className="mt-2 inline-block underline underline-offset-4">{t.programme}</a>}
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{t.tickets}</h2>
              <p>{guide.ticket}</p>
              {guide.ticketUrl && <a href={guide.ticketUrl} className="mt-2 inline-block underline underline-offset-4">{t.prices}</a>}
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{copy.transport}</h2>
              <p>{transport}</p>
              {place.approach !== place.address && <p className="mt-2">{editorial.arrival} · {place.approach}</p>}
              <a href={directions.href} className="mt-2 inline-block underline underline-offset-4">{copy.directions}</a>
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{t.experience}</h2>
              <p className="leading-relaxed">{place.history[locale]}</p>
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{editorial.route}</h2>
              <ol className="list-decimal space-y-3 pl-5">
                <li><strong>{editorial.arrival}</strong>
                  <div><a href={place.approach === mapAddress ? map : localWalk.href} className="underline underline-offset-4">{place.approach}</a></div>
                </li>
                <li>{visitStop}</li>
                {notes && <li>{notes.nextStep[locale]}</li>}
                <li><a href="#viewpoint" className="font-semibold underline underline-offset-4">{editorial.viewpoint}</a></li>
                {connections.length > 0 && (
                  <li><strong>{copy.next}</strong>
                    <ul className="mt-1 space-y-1">
                      {connections.map((stop) => (
                        <li key={stop.slug}><a className="underline underline-offset-4" href={`/${locale}/nearby/${stop.slug}`}>{nearbyDisplayName(stop, locale)}</a>
                          <span> · {stop.tagline[locale]} ({t.time} · {minutes.format(stop.minutes)})</span>
                        </li>
                      ))}
                      {['hunnerpark', 'belvedere', 'de-bastei'].includes(slug) && (
                        <li><a className="underline underline-offset-4" href={`/${locale}/kruittoren`}>Kruittoren · Kronenburgerpark</a></li>
                      )}
                    </ul>
                  </li>
                )}
              </ol>
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{t.notice}</h2>
              <p>{guide.notice}</p>
            </section>
            <section id="viewpoint" className="scroll-mt-20">
              <h2 className="font-display mb-3 text-2xl font-semibold">{editorial.viewpoint}</h2>
              <figure>
                <img src={place.photo.path} alt={name} loading="lazy"
                  className="max-h-[32rem] w-full rounded-2xl object-contain"
                  style={{ background: 'var(--bg-secondary)' }} />
                <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {name} · <a href={place.photo.credit} className="underline underline-offset-4">{copy.photo}</a>
                  {' · '}{place.photo.author}
                  {place.photo.licence && <> · {place.photo.licence.startsWith('https://')
                    ? <a href={place.photo.licence} className="underline underline-offset-4">{place.photo.licence.replace(/^https:\/\/creativecommons.org\//, '').replace(/\/$/, '')}</a>
                    : ({ zh: '公有领域', en: 'Public domain', nl: 'Publiek domein', de: 'Gemeinfrei' }[locale])}</>}
                </figcaption>
              </figure>
              <p className="mt-3 leading-relaxed">{place.viewpoint[locale]}</p>
              {notes && <p className="mt-2 leading-relaxed">{notes.photoTip[locale]}</p>}
            </section>
            <section id="reviews" className="scroll-mt-20">
              <h2 className="font-display mb-3 text-2xl font-semibold">{copy.reviews}</h2>
              <a href={map} className="underline underline-offset-4">{copy.current}</a>
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{t.guide}</h2>
              <address className="not-italic">{place.address}</address>
              {place.mapAddress && <p className="mt-1">{editorial.arrival} · {place.mapAddress}</p>}
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                <a href={map} className="underline underline-offset-4">{copy.maps}</a>
                <a href={directions.href} className="underline underline-offset-4">{copy.directions}</a>
              </div>
            </section>
            <section>
              <h2 className="font-display mb-3 text-2xl font-semibold">{editorial.faq}</h2>
              <dl className="space-y-4">
                {questions.map(({ question, answer, href, label }) => (
                  <div key={question}>
                    <dt className="font-semibold">{question}</dt>
                    <dd>
                      {answer}
                      {href && <a href={href} className="ml-2 underline underline-offset-4">{label}</a>}
                    </dd>
                  </div>
                ))}
              </dl>
              <a href={`/${locale}/nearby`} className="mt-5 inline-block underline underline-offset-4">{editorial.all}</a>
            </section>

          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
