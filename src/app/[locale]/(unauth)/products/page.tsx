import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  title:
    'Products | Water Purifiers & Kitchen Chimneys in Soro | Saraswati Enterprises',
  description:
    'Explore KENT, Livpure, Kenstar water purifiers and Hindware kitchen chimneys. Sales, installation and service in Soro and Balasore.',
};

export default async function ProductsPage() {
  const t = await getTranslations('productsPage');
  const categories = [
    {
      title: t('waterPurifiersTitle'),
      blurb: t('waterPurifiersBlurb'),
      href: '/products/water-purifiers',
      image: '/assets/images/products/web/kent-grand-star.jpg',
    },
    {
      title: t('kitchenChimneysTitle'),
      blurb: t('kitchenChimneysBlurb'),
      href: '/products/kitchen-chimneys',
      image: '/assets/images/products/web/hindware-bldc-chimneys.jpg',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-br from-blue-700 to-indigo-700 pt-36 pb-14 text-center text-white">
        <h1 className="text-3xl font-extrabold md:text-5xl">{t('heading')}</h1>
        <p className="mx-auto mt-4 max-w-2xl px-4 text-lg text-blue-100">
          {t('description')}
        </p>
      </section>
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        {categories.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={c.image}
                alt={c.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-6 transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900">{c.title}</h2>
              <p className="mt-2 text-gray-600">{c.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-semibold text-blue-600">
                {t('viewProducts')} <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
