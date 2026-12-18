import singleLocalePages from './src/lib/single-locale-pages.json';
import app from './.open-next/worker.js';
export * from './.open-next/worker.js';

const apex = 'kronenburgerpark.com';
const origin = `https://${apex}`;
const localized = /^\/(nl|en|de|zh)(?:\/|$)/;
// Only fold language selection for known page routes. Leave arbitrary paths,
// static assets and missing URLs alone when switching the origin.
const page = /^\/(?:nearby(?:\/[^/.]+)?|kruittoren|privacy-policy|terms-of-service|cookie-settings)?$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const needsRedirect = url.hostname === `www.${apex}` ||
      (url.hostname === apex && url.protocol === 'http:');
    const path = url.pathname.replace(/\/$/, '') || '/';
    // Legacy Link headers advertised translations that never existed. Only
    // redirect these exact topic slugs, leaving unrelated 404s untouched.
    const slug = path.replace(localized, '/').slice(1);
    const topic = singleLocalePages.find((entry) => entry.suffix === slug);
    if (topic) {
      const canonicalPath = `/${topic.locale}/${topic.suffix}`;
      if (needsRedirect || url.pathname !== canonicalPath) {
        return Response.redirect(origin + canonicalPath + url.search, 308);
      }
    }
    if (!needsRedirect) {
      // Some clients request Apple icons at the root without reading the HTML.
      if (url.pathname === '/apple-touch-icon.png' || url.pathname === '/apple-touch-icon-precomposed.png') {
        url.pathname = '/icons/apple-touch-icon.png';
        return env.ASSETS.fetch(new Request(url, request));
      }
      return app.fetch(request, env, ctx);
    }

    // Combine the existing Next.js slash and locale redirects with the host
    // change. Keep the original query, including duplicate keys and encoding.
    if (page.test(path)) {
      const headers = new Headers();
      for (const key of ['Accept-Language', 'Cookie']) {
        if (request.headers.has(key)) headers.set(key, request.headers.get(key));
      }
      const home = await app.fetch(new Request(origin + '/', { method: 'HEAD', headers }), env, ctx);
      const location = home.headers.get('Location');
      const locale = location && localized.exec(new URL(location, origin).pathname)?.[1];
      if (locale) {
        // A visitor's language preference must not become a cached redirect.
        return new Response(null, {
          status: 308,
          headers: {
            Location: origin + '/' + locale + (path === '/' ? '' : path) + url.search,
            'Cache-Control': 'private, no-store',
            Vary: 'Accept-Language, Cookie',
          },
        });
      }
    }
    const destination = localized.test(path) ? path : url.pathname;
    return Response.redirect(origin + destination + url.search, 308);
  },
};
