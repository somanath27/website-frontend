import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'od'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // Explicit URL wins; a saved locale cookie must not redirect away from /about.
  localeDetection: false,
});
