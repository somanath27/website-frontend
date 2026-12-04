'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { MailIcon, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-28 sm:pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="md:col-span-3">
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/assets/images/logo-portrait.png"
              alt={t('logoAlt')}
              width={80}
              height={30}
              priority
              className="rounded-full"
            />
            <h3 className="text-xl font-bold">Saraswati Enterprises</h3>
          </div>
          <p className="text-sm text-gray-300 mb-4">{t('brandDesc')}</p>
          {/* Mobile Call Button */}
          <a
            href="tel:09439263319"
            className="inline-block md:hidden bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            {t('callNow')}
          </a>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-2">
          <h4 className="text-lg font-semibold mb-4">{t('contactUs')}</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2 text-sm">
              <MailIcon size={16} className="mt-0.5 shrink-0" />
              <span className="break-all">
                saraswatienterprises.ro@gmail.com
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> 09439263319
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> {t('location')}
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2">
          <h4 className="text-lg font-semibold mb-4">{t('quickLinks')}</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/">{t('home')}</Link>
            </li>
            <li>
              <Link href="/about">{t('aboutUs')}</Link>
            </li>
            <li>
              <Link href="/services">{t('services')}</Link>
            </li>
            <li>
              <Link href="/contact">{t('contact')}</Link>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div className="md:col-span-2">
          <h4 className="text-lg font-semibold mb-4">{t('legal')}</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/privacy-policy">{t('privacyPolicy')}</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions">{t('terms')}</Link>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className="md:col-span-3">
          <h4 className="text-lg font-semibold mb-4">{t('ourLocation')}</h4>
          <div className="w-full h-48 overflow-hidden rounded-md border border-gray-400 md:h-40 lg:h-56">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3717.4625345274685!2d86.68638187380591!3d21.292732378662528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1c6fb9a80035e7%3A0x183a87f8b4161a1a!2sSaraswati%20Enterprises!5e0!3m2!1sen!2sin!4v1753435783346!5m2!1sen!2sin"
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t('mapTitle')}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-600 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Saraswati Enterprises. {t('rights')}
      </div>
    </footer>
  );
}
