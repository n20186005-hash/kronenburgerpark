import app from './.open-next/worker.js';
export * from './.open-next/worker.js';

const apex = 'kronenburgerpark.com';
const origin = `https://${apex}`;
const localized = /^\/(nl|en|de|zh)(?:\/|$)/;
// Only fold language selection for known page routes. Leave arbitrary paths,
// static assets and missing URLs alone when switching the origin.
const page = /^\/(?:nearby(?:\/[^/.]+)?|kruittoren|privacy-policy|terms-of-service|cookie-settings|altstadt-nijmegen|sehenswuerdigkeiten-nijmegen|parkeren-kronenburgerpark|dierenweide-kronenburgerpark)?$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const needsRedirect = url.hostname === `www.${apex}` ||
      (url.hostname === apex && url.protocol === 'http:');
    if (!needsRedirect) {
      return app.fetch(request, env, ctx);
    }

    // Combine the existing Next.js slash and locale redirects with the host
    // change. Keep the original query, including duplicate keys and encoding.
    const path = url.pathname.replace(/\/$/, '') || '/';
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
