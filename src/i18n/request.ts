import {getRequestConfig} from 'next-intl/server';
import enMessages from '../../messages/en.json';
import odMessages from '../../messages/od.json';

export const locales = ['en', 'od'] as const;
export const defaultLocale = 'en' as const;

const messagesByLocale = {
  en: enMessages,
  od: odMessages,
};

export default getRequestConfig(async ({requestLocale}) => {
  const requested = await requestLocale;
  const locale = locales.includes(requested as any) ? requested! : defaultLocale;
  return {
    locale,
    messages: messagesByLocale[locale as keyof typeof messagesByLocale],
  };
});
