'use client';

import Carousel from '@/components/Carousel';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import products from '@/data/products.json';
import getPhotoProducts from '@/utils/products';
import { Product } from '@/types/product';
import ProductCard from '@/components/ProductCard';
import { BUSINESS_INFO } from '@/data/constants';
import { Phone, MessageCircle, Wrench, TrendingUp, MapPin } from 'lucide-react';

export default function HomePage() {
  const t = useTranslations('home');
  const allProducts = getPhotoProducts(products as Product[]);
  const waterPurifiers = allProducts
    .filter((p) => p.category === 'water-purifiers')
    .slice(0, 3);
  const chimneys = allProducts
    .filter((p) => p.category === 'kitchen-chimneys')
    .slice(0, 3);

  return (
    <main className="w-full mx-auto">
      {/* Hero Carousel */}
      <Carousel />

      {/* Water Purifiers Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('water_purifiers_title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('water_purifiers_desc')}
            </p>
          </div>

          {/* Featured Products */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {waterPurifiers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/products/water-purifiers"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {t('view_all_purifiers')}
            </Link>
          </div>
        </div>
      </section>

      {/* Kitchen Chimneys Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('chimneys_title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('chimneys_desc')}
            </p>
          </div>

          {/* Featured Products */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {chimneys.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/products/kitchen-chimneys"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {t('view_all_chimneys')}
            </Link>
          </div>
        </div>
      </section>

      {/* RO Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('ro_services_title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('ro_services_desc')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                icon: Wrench,
                title: t('service_installation'),
                desc: t('service_installation_desc'),
              },
              {
                icon: TrendingUp,
                title: t('service_repair'),
                desc: t('service_repair_desc'),
              },
              {
                icon: Wrench,
                title: t('service_filter'),
                desc: t('service_filter_desc'),
              },
              {
                icon: TrendingUp,
                title: t('service_maintenance'),
                desc: t('service_maintenance_desc'),
              },
            ].map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-blue-50 p-6 rounded-lg text-center border border-blue-100"
                >
                  <Icon size={40} className="text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">{service.desc}</p>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=${t('whatsappServiceMessage', { service: service.title })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition"
                  >
                    {t('book_service')}
                  </a>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/ro-service-soro"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {t('learn_more_ro')}
            </Link>
          </div>
        </div>
      </section>

      {/* Kitchen Chimney Services */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('chimney_services_title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('chimney_services_desc')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: t('chimney_installation'),
                desc: t('chimney_installation_desc'),
              },
              {
                title: t('chimney_cleaning'),
                desc: t('chimney_cleaning_desc'),
              },
              {
                title: t('chimney_maintenance'),
                desc: t('chimney_maintenance_desc'),
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-orange-50 p-6 rounded-lg text-center border border-orange-100"
              >
                <MapPin size={40} className="text-orange-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/kitchen-chimneys-soro"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {t('learn_more_chimney')}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('cta_title')}
          </h2>
          <p className="text-lg mb-8 opacity-90">{t('cta_desc')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              <Phone size={20} />
              {t('call_now')}
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-600 transition"
            >
              <MessageCircle size={20} />
              {t('whatsapp_now')}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
