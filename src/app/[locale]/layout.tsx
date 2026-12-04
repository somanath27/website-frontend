import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Saraswati Enterprises',
  description: 'Quality water purifiers and kitchen chimneys',
};

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* GTM */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-M83RBHLTDJ"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M83RBHLTDJ');
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
