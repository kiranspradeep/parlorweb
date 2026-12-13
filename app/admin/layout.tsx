import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';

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
    <div className="min-h-screen bg-ivory-50 text-espresso-900 antialiased selection:bg-rose-200 selection:text-espresso-900 font-sans flex flex-col lg:flex-row">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader />
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}