import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `Admin Portal | ${siteConfig.businessName.en}`,
  description: 'Management dashboard for Beauty & Style parlour',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory-50 text-espresso-900 antialiased selection:bg-rose-200 selection:text-espresso-900 font-sans">
      {children}
    </div>
  );
}