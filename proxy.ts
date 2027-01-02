import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

const localized = createMiddleware(routing);
const englishOnly = createMiddleware({
  ...routing,
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});

export default function proxy(request: import('next/server').NextRequest) {
  const path = request.nextUrl.pathname;
  // Keep the user's language preference for the next translated page.
  return path === '/rain-sounds-app' || path === '/pink-noise-app'
    ? englishOnly(request)
    : localized(request);
}

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(es)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
