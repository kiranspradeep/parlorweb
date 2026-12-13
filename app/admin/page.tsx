import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Eye,
  Gem,
  HeartHandshake,
  Image as ImageIcon,
  Palette,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import { getAdminSession } from '@/lib/auth';
import { getDashboardOverviewStats } from '@/services/content.service';
import { getCategoryLabel, siteConfig } from '@/lib/site';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { formatDate } from '@/lib/utils';

export default async function AdminDashboardOverviewPage() {
  const session = await getAdminSession();
  const stats = await getDashboardOverviewStats();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-rose-100/80 via-ivory-100 to-champagne-100/60 border border-rose-200/60 rounded-3xl p-6 md:p-8 shadow-editorial flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 text-rose-700 border border-rose-200/80 mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            Parlour Manager Active
          </span>
          <h1 className="font-serif text-2xl md:text-3xl font-medium text-espresso-900 tracking-tight">
            Welcome back, {session?.name || siteConfig.ownerName.en}
          </h1>
          <p className="text-sm text-espresso-700/80 mt-1 max-w-xl">
            Manage your bridal makeup works, customer testimonials, and rental ornament showcase for {siteConfig.businessName.en} ({siteConfig.location.city.en}).
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/works/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-espresso-900 text-ivory-50 text-xs font-medium hover:bg-espresso-800 transition shadow-sm"
          >
            <Plus className="w-4 h-4 text-rose-300" />
            <span>New Makeup Work</span>
          </Link>

          <Link
            href="/admin/testimonials/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-champagne-200 text-espresso-900 text-xs font-medium hover:bg-rose-50/50 transition shadow-2xs"
          >
            <Plus className="w-4 h-4 text-rose-600" />
            <span>New Testimonial</span>
          </Link>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Makeup Works */}
        <Link
          href="/admin/works"
          className="group bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial hover:border-rose-300 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-espresso-700/60 font-semibold">
              Makeup Works
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100 group-hover:scale-105 transition">
              <Palette className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-serif font-medium text-espresso-900">
              {stats.totalWorks}
            </span>
            <span className="text-xs text-espresso-700/60">total works</span>
          </div>

          <div className="mt-3 pt-3 border-t border-champagne-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-medium">
              {stats.publishedWorks} Published
            </span>
            <span className="text-amber-700 font-medium">
              {stats.draftWorks} Drafts
            </span>
          </div>
        </Link>

        {/* Card 2: Gallery Images */}
        <Link
          href="/admin/gallery"
          className="group bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial hover:border-rose-300 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-espresso-700/60 font-semibold">
              Photo Gallery
            </span>
            <div className="w-9 h-9 rounded-xl bg-champagne-100 text-champagne-400 flex items-center justify-center border border-champagne-200 group-hover:scale-105 transition">
              <ImageIcon className="w-4 h-4 text-espresso-800" />
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-serif font-medium text-espresso-900">
              {stats.totalGalleryItems}
            </span>
            <span className="text-xs text-espresso-700/60">images/entries</span>
          </div>

          <div className="mt-3 pt-3 border-t border-champagne-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-medium">
              {stats.publishedGalleryItems} Published
            </span>
            <span className="text-amber-700 font-medium">
              {stats.draftGalleryItems} Drafts
            </span>
          </div>
        </Link>

        {/* Card 3: Testimonials */}
        <Link
          href="/admin/testimonials"
          className="group bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial hover:border-rose-300 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-espresso-700/60 font-semibold">
              Customer Reviews
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100 group-hover:scale-105 transition">
              <HeartHandshake className="w-4 h-4" />
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-serif font-medium text-espresso-900">
              {stats.totalTestimonials}
            </span>
            <span className="text-xs text-espresso-700/60">testimonials</span>
          </div>

          <div className="mt-3 pt-3 border-t border-champagne-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-medium">
              {stats.publishedTestimonials} Published
            </span>
            <span className="text-amber-700 font-medium">
              {stats.draftTestimonials} Drafts
            </span>
          </div>
        </Link>
      </div>

      {/* Two Column Layout: Recent Works & Recent Testimonials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Makeup Works */}
        <div className="bg-white rounded-2xl border border-champagne-200/80 p-6 shadow-editorial">
          <div className="flex items-center justify-between pb-4 border-b border-champagne-100">
            <div>
              <h2 className="font-serif text-lg font-medium text-espresso-900">
                Recent Makeup Works
              </h2>
              <p className="text-xs text-espresso-700/60 mt-0.5">
                Latest portfolio additions and bridal transformations
              </p>
            </div>
            <Link
              href="/admin/works"
              className="text-xs font-medium text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-champagne-100 mt-2">
            {stats.recentWorks.length === 0 ? (
              <p className="text-xs text-espresso-700/50 py-6 text-center">
                No makeup works added yet.
              </p>
            ) : (
              stats.recentWorks.map((work) => (
                <div
                  key={work.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-champagne-100 border border-champagne-200">
                      <Image
                        src={work.coverImageUrl}
                        alt={work.titleEn}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-espresso-900 truncate">
                        {work.titleEn}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-medium text-espresso-700/60">
                          {getCategoryLabel(work.category, 'en')}
                        </span>
                        <span className="text-[11px] text-espresso-700/40">•</span>
                        <span className="text-[11px] text-espresso-700/50">
                          {formatDate(work.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <StatusBadge status={work.status} />
                    <Link
                      href={`/admin/works/${work.id}`}
                      className="p-1.5 rounded-lg text-espresso-700/60 hover:text-espresso-900 hover:bg-ivory-100 transition"
                      title="Edit Work"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Testimonials */}
        <div className="bg-white rounded-2xl border border-champagne-200/80 p-6 shadow-editorial">
          <div className="flex items-center justify-between pb-4 border-b border-champagne-100">
            <div>
              <h2 className="font-serif text-lg font-medium text-espresso-900">
                Recent Testimonials
              </h2>
              <p className="text-xs text-espresso-700/60 mt-0.5">
                Feedback from brides and parlour clients
              </p>
            </div>
            <Link
              href="/admin/testimonials"
              className="text-xs font-medium text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-champagne-100 mt-2">
            {stats.recentTestimonials.length === 0 ? (
              <p className="text-xs text-espresso-700/50 py-6 text-center">
                No customer testimonials added yet.
              </p>
            ) : (
              stats.recentTestimonials.map((t) => (
                <div
                  key={t.id}
                  className="py-3.5 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-espresso-900">
                        {t.customerName}
                      </p>
                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-espresso-700/70 mt-1 line-clamp-2 italic">
                      "{t.contentEn}"
                    </p>
                    <p className="text-[11px] text-espresso-700/40 mt-1">
                      {formatDate(t.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <StatusBadge status={t.status} />
                    <Link
                      href={`/admin/testimonials/${t.id}`}
                      className="p-1.5 rounded-lg text-espresso-700/60 hover:text-espresso-900 hover:bg-ivory-100 transition"
                      title="Edit Testimonial"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}