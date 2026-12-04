import { getRequestConfig } from 'next-intl/server';
import enMessages from '../../messages/en.json';
import odMessages from '../../messages/od.json';
import { routing } from './routing';

export const { locales, defaultLocale } = routing;

const messagesByLocale = {
  en: enMessages,
  od: odMessages,
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = locales.includes(requested as (typeof locales)[number])
    ? (requested as (typeof locales)[number])
    : defaultLocale;
  return {
    locale,
    messages: messagesByLocale[locale],
  };
});
