import { getAdminSession } from '@/lib/auth';
import { getDashboardOverviewStats } from '@/services/content.service';
import { siteConfig } from '@/lib/site';

export default async function AdminDashboardOverviewPage() {
  const session = await getAdminSession();
  const stats = await getDashboardOverviewStats();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between pb-6 border-b border-champagne-200">
        <div>
          <h1 className="text-2xl font-serif text-espresso-900 font-medium">
            Welcome, {session?.name || 'Seena'}
          </h1>
          <p className="text-sm text-espresso-700/70 mt-1">
            {siteConfig.businessName.en} • Admin Overview
          </p>
        </div>
        <form action="/api/admin/auth/logout" method="POST">
          <button
            type="submit"
            className="px-4 py-2 text-xs font-medium bg-white border border-champagne-200 rounded-xl hover:bg-rose-50 text-rose-700 transition shadow-sm"
          >
            Sign Out
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial">
          <p className="text-xs uppercase tracking-wider text-espresso-700/60 font-medium">
            Testimonials
          </p>
          <p className="text-3xl font-serif text-espresso-900 mt-2 font-medium">
            {stats.totalTestimonials}
          </p>
          <p className="text-xs text-rose-600 mt-1">
            {stats.publishedTestimonials} published • {stats.draftTestimonials} drafts
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial">
          <p className="text-xs uppercase tracking-wider text-espresso-700/60 font-medium">
            Makeup Works
          </p>
          <p className="text-3xl font-serif text-espresso-900 mt-2 font-medium">
            {stats.totalWorks}
          </p>
          <p className="text-xs text-rose-600 mt-1">
            {stats.publishedWorks} published • {stats.draftWorks} drafts
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-champagne-200/80 shadow-editorial">
          <p className="text-xs uppercase tracking-wider text-espresso-700/60 font-medium">
            Gallery Items
          </p>
          <p className="text-3xl font-serif text-espresso-900 mt-2 font-medium">
            {stats.totalGalleryItems}
          </p>
          <p className="text-xs text-rose-600 mt-1">
            {stats.publishedGalleryItems} published • {stats.draftGalleryItems} drafts
          </p>
        </div>
      </div>
    </div>
  );
}