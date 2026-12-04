'use client';

import { useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  const getLocalizedPath = (newLocale: string) => {
    // Remove current locale from path and add new locale
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    return `/${newLocale}${pathWithoutLocale}`;
  };

  return (
    <div className="flex items-center gap-2">
      <Globe size={16} className="text-gray-600" />
      <div className="flex gap-1">
        <Link
          href={getLocalizedPath('en')}
          className={`px-2 py-1 text-xs font-semibold rounded transition ${
            locale === 'en'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          EN
        </Link>
        <Link
          href={getLocalizedPath('od')}
          className={`px-2 py-1 text-xs font-semibold rounded transition ${
            locale === 'od'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ଓଡ଼ିଆ
        </Link>
      </div>
    </div>
  );
}
