import { ReactNode } from 'react';
import { LayoutClient } from './_layout-client';

export default function UnauthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <LayoutClient>{children}</LayoutClient>;
}
