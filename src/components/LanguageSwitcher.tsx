'use client';

import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';
import Link from 'next/link';
import { getPathname, usePathname } from '@/i18n/navigation';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  const linkClass = (target: string) =>
    `px-2 py-1 text-xs font-semibold rounded transition ${
      locale === target
        ? 'bg-blue-600 text-white'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
    }`;

  return (
    <div className="flex items-center gap-2">
      <Globe size={16} className="text-gray-600" />
      <div className="flex gap-1">
        <Link
          href={getPathname({ href: pathname, locale: 'en' })}
          className={linkClass('en')}
        >
          EN
        </Link>
        <Link
          href={getPathname({ href: pathname, locale: 'od' })}
          className={linkClass('od')}
        >
          ଓଡ଼ିଆ
        </Link>
      </div>
    </div>
  );
}
