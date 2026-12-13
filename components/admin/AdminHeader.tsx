'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink } from 'lucide-react';

export function AdminHeader() {
  const pathname = usePathname();

  if (pathname === '/admin/login') {
    return null;
  }

  const getPageTitle = () => {
    if (pathname === '/admin') return 'Dashboard Overview';
    if (pathname.startsWith('/admin/works')) return 'Makeup Works & Portfolio';
    if (pathname.startsWith('/admin/gallery')) return 'Photo Gallery Management';
    if (pathname.startsWith('/admin/testimonials')) return 'Customer Testimonials';
    return 'Admin';
  };

  const todayFormatted = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-champagne-200/80 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        <h2 className="font-serif text-xl font-medium text-espresso-900">
          {getPageTitle()}
        </h2>
        <p className="text-xs text-espresso-700/60 mt-0.5">
          {todayFormatted} • Koyilandy, Kozhikode
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/en"
          target="_blank"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-ivory-100 hover:bg-champagne-100 text-espresso-800 text-xs font-medium border border-champagne-200 transition shadow-2xs"
        >
          <span>Preview Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-espresso-700/60" />
        </Link>
      </div>
    </header>
  );
}