'use client';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { useMessages } from 'next-intl';

export default function UnauthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const messages = useMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <div className="flex flex-col justify-between w-full min-h-screen mx-auto">
        <Header />
        {children}
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
