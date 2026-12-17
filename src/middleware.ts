import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Metadata and the sitemap share route-aware alternates. Automatic Link
// headers also advertise missing translations for single-language topics.
export default createMiddleware({ ...routing, alternateLinks: false });

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
