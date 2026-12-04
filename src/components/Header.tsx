'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { Menu, X, PhoneCallIcon, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { BUSINESS_INFO } from '@/data/constants';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const t = useTranslations('navigation');
  const h = useTranslations('header');
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: t('home'), href: '/' },
    { name: t('water_purifiers'), href: '/products/water-purifiers' },
    { name: t('kitchen_chimneys'), href: '/products/kitchen-chimneys' },
    { name: t('ro_services'), href: '/ro-service-soro' },
    { name: t('about'), href: '/about' },
    { name: t('contact'), href: '/contact' },
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 bg-white shadow-md backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/assets/images/logo.png"
            alt={h('logoAlt')}
            width={100}
            height={60}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 font-medium text-sm">
          {navLinks.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              className="text-gray-700 transition hover:text-blue-600"
            >
              {name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center gap-2 text-[#101010] font-medium hover:text-blue-600 transition"
            title={h('call')}
          >
            <PhoneCallIcon size={18} className="text-blue-500" />
            <span className="text-sm">{BUSINESS_INFO.phone}</span>
          </a>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(h('waMsg'))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded-lg font-medium text-sm hover:bg-green-600 transition"
            title={h('waLabel')}
          >
            <MessageCircle size={16} />
            {t('whatsapp')}
          </a>
          <Link
            href="/booking"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            {t('book_now')}
          </Link>
        </div>

        {/* Mobile Phone & Menu */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition text-xs font-semibold px-2 py-1.5 rounded hover:bg-blue-50"
            title={h('call')}
          >
            <PhoneCallIcon size={14} />
            <span>{BUSINESS_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#101010] focus:outline-none"
            aria-label={menuOpen ? h('close') : h('open')}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-16 max-h-[calc(100vh-4rem-2rem)] overflow-y-auto border-t border-gray-100 bg-white px-5 pb-6 pt-4 shadow-xl">
          <nav className="flex flex-col divide-y divide-gray-100">
            {navLinks.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-gray-800 transition hover:text-blue-600"
              >
                {name}
              </Link>
            ))}
          </nav>

          <div className="mt-5">
            <LanguageSwitcher />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-3 py-2.5 text-sm font-semibold text-blue-700"
            >
              <PhoneCallIcon size={18} /> {t('call_now')}
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(h('waMsg'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-green-500 px-3 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle size={18} /> {t('whatsapp')}
            </a>
          </div>
          <Link
            href="/booking"
            onClick={() => setMenuOpen(false)}
            className="mt-3 block w-full rounded-lg bg-blue-600 px-4 py-3 text-center text-base font-semibold text-white"
          >
            {t('book_service')}
          </Link>
        </div>
      )}
    </header>
  );
}
