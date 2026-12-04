import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'od'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});
