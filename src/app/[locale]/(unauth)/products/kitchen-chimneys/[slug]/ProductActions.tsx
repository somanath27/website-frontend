'use client';

import { useTranslations } from 'next-intl';
import { trackEvent } from '@/utils/tracking';

interface ProductActionsProps {
  productModel: string;
  whatsappUrl: string;
  phoneUrl: string;
  whatsappMessage: string;
  source?: string;
  colorTheme?: 'blue' | 'amber';
}

export function ProductCTAButtons({
  productModel,
  whatsappUrl,
  phoneUrl,
  colorTheme = 'blue',
}: Omit<ProductActionsProps, 'whatsappMessage' | 'source'>) {
  const t = useTranslations('productActions');
  const themeClass = colorTheme === 'amber' ? 'amber' : 'blue';
  return (
    <div className="space-y-3">
      <a
        href={whatsappUrl}
        className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg text-center transition"
        onClick={() => trackEvent('click_whatsapp', { product: productModel })}
      >
        {t('enquireWhatsApp')}
      </a>
      <a
        href={phoneUrl}
        className={`block w-full bg-${themeClass}-600 hover:bg-${themeClass}-700 text-white font-bold py-3 px-6 rounded-lg text-center transition`}
        onClick={() => trackEvent('click_call', { product: productModel })}
      >
        {t('callForDetails')}
      </a>
    </div>
  );
}

export function ProductDetailsCTA({
  whatsappUrl,
  phoneUrl,
  source,
  colorTheme = 'amber',
}: Omit<ProductActionsProps, 'productModel' | 'whatsappMessage'>) {
  const t = useTranslations('productActions');
  const whiteTextClass =
    colorTheme === 'amber' ? 'text-amber-700' : 'text-blue-600';
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href={whatsappUrl}
        className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-bold transition"
        onClick={() =>
          trackEvent('click_whatsapp', {
            source: source || 'product-detail-cta',
          })
        }
      >
        {t('whatsappUs')}
      </a>
      <a
        href={phoneUrl}
        className={`bg-white ${whiteTextClass} hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition`}
        onClick={() =>
          trackEvent('click_call', { source: source || 'product-detail-cta' })
        }
      >
        {t('callNow')}
      </a>
    </div>
  );
}
