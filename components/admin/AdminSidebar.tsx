    'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  Gem,
  HeartHandshake,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  {
    label: 'Overview',
    href: '/admin',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: 'Makeup Works',
    href: '/admin/works',
    icon: Palette,
  },
  {
    label: 'Rental Ornaments',
    href: '/admin/works?category=JEWELLERY_RENTAL',
    icon: Gem,
  },
  {
    label: 'Photo Gallery',
    href: '/admin/gallery',
    icon: ImageIcon,
  },
  {
    label: 'Testimonials',
    href: '/admin/testimonials',
    icon: HeartHandshake,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Do not show sidebar on the login page
  if (pathname === '/admin/login') {
    return null;
  }

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  };

  const navContent = (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="p-6 border-b border-champagne-200/80">
        <Link href="/admin" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center border border-rose-200/80 shadow-sm group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-medium text-espresso-900 tracking-tight leading-none">
              {siteConfig.businessName.en}
            </h1>
            <p className="text-[11px] text-espresso-700/60 mt-1 uppercase tracking-wider font-medium">
              Admin Portal
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-semibold text-espresso-700/50 uppercase tracking-widest">
          Content Management
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href.split('?')[0]);
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition',
                isActive
                  ? 'bg-espresso-900 text-ivory-50 shadow-sm'
                  : 'text-espresso-800 hover:bg-champagne-100/70 hover:text-espresso-900'
              )}
            >
              <Icon className={cn('w-4 h-4', isActive ? 'text-rose-300' : 'text-espresso-700/60')} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-6 px-3 pb-2 text-[10px] font-semibold text-espresso-700/50 uppercase tracking-widest">
          Quick Links
        </div>

        <Link
          href="/en"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-espresso-800 hover:bg-champagne-100/70 transition"
        >
          <span className="flex items-center gap-3">
            <ExternalLink className="w-4 h-4 text-espresso-700/60" />
            <span>Visit Live Site</span>
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-100/80 text-rose-700 font-semibold">
            en
          </span>
        </Link>
      </nav>

      {/* Owner Profile & Logout Footer */}
      <div className="p-4 border-t border-champagne-200/80 bg-ivory-100/50">
        <div className="flex items-center justify-between mb-3 px-1">
          <div>
            <p className="text-xs font-medium text-espresso-900">
              {siteConfig.ownerName.en} (Owner)
            </p>
            <p className="text-[11px] text-espresso-700/60">
              {siteConfig.location.city.en}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-xl bg-white border border-champagne-200 text-rose-700 hover:bg-rose-50 hover:border-rose-200 transition shadow-sm"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-champagne-200 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-serif text-base font-medium text-espresso-900">
            {siteConfig.businessName.en}
          </span>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-espresso-800 hover:bg-champagne-100 transition"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-espresso-900/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 w-72 bg-white z-50 shadow-2xl transform transition-transform duration-200 ease-in-out lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {navContent}
      </div>

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-champagne-200/80 min-h-screen sticky top-0">
        {navContent}
      </aside>
    </>
  );
}