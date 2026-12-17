import app from './.open-next/worker.js';
export * from './.open-next/worker.js';

const publicHosts = new Set(['kronenburgerpark.com', 'www.kronenburgerpark.com']);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && publicHosts.has(url.hostname)) {
      // Change only the scheme, before locale routing or query normalization.
      return Response.redirect(request.url.replace(/^http:/, 'https:'), 308);
    }

    return app.fetch(request, env, ctx);
  },
};
