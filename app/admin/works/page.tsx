import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { getMakeupWorks } from '@/services/content.service';
import { getCategoryLabel } from '@/lib/site';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { formatDate } from '@/lib/utils';

export default async function AdminWorksListPage() {
  const result = await getMakeupWorks({ pageSize: 50 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-champagne-200">
        <div>
          <h1 className="font-serif text-2xl font-medium text-espresso-900">
            Makeup Works & Portfolio
          </h1>
          <p className="text-xs text-espresso-700/60 mt-1">
            Manage bridal makeovers, reception looks, and rental ornaments.
          </p>
        </div>
        <Link
          href="/admin/works/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-espresso-900 text-ivory-50 text-xs font-medium hover:bg-espresso-800 transition"
        >
          <Plus className="w-4 h-4 text-rose-300" />
          <span>Add New Work</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-champagne-200/80 overflow-hidden shadow-editorial">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory-100/70 border-b border-champagne-200 text-espresso-800 uppercase tracking-wider font-semibold">
            <tr>
              <th className="p-4">Cover</th>
              <th className="p-4">Title (English)</th>
              <th className="p-4">Category</th>
              <th className="p-4">Featured</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-champagne-100">
            {result.items.map((work) => (
              <tr key={work.id} className="hover:bg-ivory-50/60 transition">
                <td className="p-4">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-champagne-100 border border-champagne-200">
                    <Image
                      src={work.coverImageUrl}
                      alt={work.titleEn}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                </td>
                <td className="p-4 font-medium text-espresso-900">
                  {work.titleEn}
                </td>
                <td className="p-4 text-espresso-700/80 font-medium">
                  {getCategoryLabel(work.category, 'en')}
                </td>
                <td className="p-4">
                  {work.featured ? (
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-semibold uppercase">
                      Featured
                    </span>
                  ) : (
                    <span className="text-espresso-700/40">—</span>
                  )}
                </td>
                <td className="p-4">
                  <StatusBadge status={work.status} />
                </td>
                <td className="p-4 text-espresso-700/50">
                  {formatDate(work.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}