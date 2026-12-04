import type { Metadata } from 'next';
import products from '@/data/products.json';
import getPhotoProducts from '@/utils/products';
import ProductListing from '@/components/ProductListing';
import { Product } from '@/types/product';
import { BUSINESS_INFO } from '@/data/constants';
import { MessageCircle, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title:
    'Kitchen Chimneys in Soro, Balasore | Hindware | Saraswati Enterprises',
  description:
    'Hindware kitchen chimneys in Soro and Balasore. Professional installation, cleaning and repair across nearby villages.',
};

export default function ChimneysPage() {
  const chimneys = getPhotoProducts(products as Product[]).filter(
    (p) => p.category === 'kitchen-chimneys'
  );
  const whatsapp = `https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent("Hello, I'd like help choosing a kitchen chimney")}`;

  return (
    <>
      {/* Discount Banner - 100% Full Width - Outside Main */}
      <div className="fixed top-16 left-0 right-0 w-screen bg-gradient-to-r from-orange-600 to-orange-700 text-white py-3 text-center z-40">
        <p className="text-xs sm:text-sm md:text-base font-semibold leading-tight">
          🎉 Special Offer: Up to{' '}
          <span className="text-base sm:text-lg md:text-xl font-bold">
            40% OFF
          </span>{' '}
          on selected kitchen chimneys!
        </p>
      </div>

      <main className="min-h-screen bg-white pb-20 pt-24">
        <section className="pb-16 text-gray-900">
          <div className="pt-8 px-4">
            <div className="mx-auto max-w-7xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Kitchen Chimneys
              </p>
              <h1 className="mt-3 max-w-3xl text-3xl font-extrabold md:text-5xl">
                Hindware kitchen chimneys for a cleaner kitchen
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-600">
                Chimneys that clear smoke, grease and odour, with installation,
                cleaning and repair in Soro, Balasore and nearby villages.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600"
                >
                  <MessageCircle size={18} /> Enquire on WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
                >
                  <Phone size={18} /> Call {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pt-10">
          <ProductListing products={chimneys} />
        </div>
      </main>
    </>
  );
}
