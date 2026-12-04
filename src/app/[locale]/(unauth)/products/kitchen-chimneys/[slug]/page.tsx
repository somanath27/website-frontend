import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import products from '@/data/products.json';
import getPhotoProducts from '@/utils/products';
import { Product } from '@/types/product';
import { BUSINESS_INFO } from '@/data/constants';
import { generateProductSchema, generateBreadcrumbSchema } from '@/utils/seo';
import { ProductCTAButtons, ProductDetailsCTA } from './ProductActions';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = getPhotoProducts(products as Product[]).find(
    (p) => p.slug === resolvedParams.slug && p.category === 'kitchen-chimneys'
  );

  if (!product) {
    return {};
  }

  const title = `${product.model} - ${product.brand} Kitchen Chimney | Saraswati Enterprises`;
  const description = `Explore ${product.brand} ${product.model} kitchen chimney. Modern design, powerful suction, easy cleaning. Installation & service in Soro, Balasore. WhatsApp: ${BUSINESS_INFO.whatsapp}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `${BUSINESS_INFO.website}/products/kitchen-chimneys/${resolvedParams.slug}`,
    },
  };
}

export async function generateStaticParams() {
  const chimneys = getPhotoProducts(products as Product[]).filter(
    (p) => p.category === 'kitchen-chimneys'
  );
  return chimneys.map((p) => ({ slug: p.slug }));
}

function getRelatedProducts(product: Product, count: number = 3) {
  const isRelated = (p: Product) => {
    const sameCategory = p.category === product.category;
    const differentItem = p.id !== product.id;
    const sameBrand = p.brand === product.brand;
    return sameCategory && differentItem && sameBrand;
  };
  return getPhotoProducts(products as Product[])
    .filter(isRelated)
    .slice(0, count);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = getPhotoProducts(products as Product[]).find(
    (p) => p.slug === resolvedParams.slug && p.category === 'kitchen-chimneys'
  );

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);
  const t = await getTranslations('productDetail');
  const c = await getTranslations('kitchenChimneyDetail');
  const tl = await getTranslations('products.kitchenChimneys');
  const whatsappMessage = encodeURIComponent(
    c('whatsappMessage', { model: product.model })
  );

  const breadcrumbs: Array<{ name: string; url?: string }> = [
    { name: t('home'), url: '/' },
    { name: t('products'), url: '/products' },
    { name: tl('title'), url: '/products/kitchen-chimneys' },
    { name: product.model },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateProductSchema(product)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbs)),
        }}
      />

      <main className="min-h-screen bg-gray-50 pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Breadcrumbs */}
          <nav className="mb-8">
            <ol className="flex gap-2 text-sm text-gray-600 flex-wrap">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.name} className="flex items-center gap-2">
                  {i > 0 && <span className="text-gray-400">/</span>}
                  {crumb.url ? (
                    <Link
                      href={crumb.url}
                      className="text-blue-600 hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  ) : (
                    <span className="text-gray-900 font-medium">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Product Image */}
            <div className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center min-h-96">
              {product.image ? (
                <div className="relative w-full h-96">
                  <Image
                    src={product.image}
                    alt={`${product.brand} ${product.model}`}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-48 h-48 mx-auto bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-gray-500">{t('noImage')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Product Details */}
            <div>
              <div className="mb-6">
                <div className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  {product.brand}
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  {product.model}
                </h1>
                <p className="text-gray-600 text-lg mb-4">{c('tagline')}</p>
              </div>

              {/* Specifications */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {t('specifications')}
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('categoryLabel')}</span>
                    <span className="font-medium text-gray-900">
                      {product.category.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{c('capacityLabel')}</span>
                    <span className="font-medium text-gray-900">
                      {product.capacity}
                    </span>
                  </div>
                  {product.suction && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        {c('flowRateLabel')}
                      </span>
                      <span className="font-medium text-gray-900">
                        {product.suction}
                      </span>
                    </div>
                  )}
                  {product.warranty && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t('warranty')}</span>
                      <span className="font-medium text-gray-900">
                        {product.warranty}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    {t('keyFeatures')}
                  </h2>
                  <ul className="space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Price Section */}
              <div className="bg-amber-50 rounded-lg p-6 mb-6 border border-amber-200">
                <p className="text-gray-700 font-medium mb-4">
                  {c('priceNote')}
                </p>
              </div>

              {/* CTA Buttons */}
              <ProductCTAButtons
                productModel={product.model}
                whatsappUrl={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${whatsappMessage}`}
                phoneUrl={`tel:${BUSINESS_INFO.phoneRaw}`}
                colorTheme="amber"
              />
            </div>
          </div>

          {/* Description & Services */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t('aboutProduct')}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                {c('aboutParagraph1', {
                  model: product.model,
                  brand: product.brand,
                  capacity: product.capacity ?? '',
                })}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {c('aboutParagraph2')}
              </p>
            </div>

            {/* Services */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t('ourServices')}
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 mt-1">●</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {t('installationTitle')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {c('installationDescription')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 mt-1">●</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {c('maintenanceTitle')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {c('maintenanceDescription')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 mt-1">●</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {t('repairTitle')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {t('repairDescription')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 mt-1">●</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {t('spareTitle')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {t('spareDescription')}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {c('relatedProducts', { brand: product.brand })}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                  >
                    <div className="relative bg-gray-200 h-40 w-full">
                      {relatedProduct.image ? (
                        <Image
                          src={relatedProduct.image}
                          alt={`${relatedProduct.brand} ${relatedProduct.model}`}
                          fill
                          className="object-contain"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <span className="text-gray-500">{t('noImage')}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600 font-medium">
                        {relatedProduct.brand}
                      </p>
                      <h3 className="font-bold text-gray-900 mb-2">
                        {relatedProduct.model}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        {relatedProduct.capacity}
                      </p>
                      <Link
                        href={`/products/kitchen-chimneys/${relatedProduct.slug}`}
                        className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded font-medium transition text-sm"
                      >
                        {t('viewDetails')}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {t('faqHeading')}
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {c('faqSizeQuestion')}
                </h3>
                <p className="text-gray-700">{c('faqSizeAnswer')}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {c('faqInstallationQuestion')}
                </h3>
                <p className="text-gray-700">{c('faqInstallationAnswer')}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {c('faqCleanQuestion')}
                </h3>
                <p className="text-gray-700">{c('faqCleanAnswer')}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {t('faqAreaQuestion')}
                </h3>
                <p className="text-gray-700">{t('faqAreaAnswer')}</p>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">{c('readyTitle')}</h2>
            <p className="text-lg mb-6 opacity-90">{c('readyDescription')}</p>
            <ProductDetailsCTA
              whatsappUrl={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(
                c('ctaMessage', { model: product.model })
              )}`}
              phoneUrl={`tel:${BUSINESS_INFO.phoneRaw}`}
              source="product-detail-cta"
              colorTheme="amber"
            />
          </div>
        </div>
      </main>
    </>
  );
}
