import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getTestimonials } from '@/services/content.service';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { formatDate } from '@/lib/utils';

export default async function AdminTestimonialsListPage() {
  const result = await getTestimonials({ pageSize: 50 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-champagne-200">
        <div>
          <h1 className="font-serif text-2xl font-medium text-espresso-900">
            Customer Testimonials
          </h1>
          <p className="text-xs text-espresso-700/60 mt-1">
            Manage bilingual feedback from your brides and parlour clients.
          </p>
        </div>
        <Link
          href="/admin/testimonials/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-espresso-900 text-ivory-50 text-xs font-medium hover:bg-espresso-800 transition"
        >
          <Plus className="w-4 h-4 text-rose-300" />
          <span>Add Testimonial</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-champagne-200/80 overflow-hidden shadow-editorial">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory-100/70 border-b border-champagne-200 text-espresso-800 uppercase tracking-wider font-semibold">
            <tr>
              <th className="p-4">Customer Name</th>
              <th className="p-4">English Feedback</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-champagne-100">
            {result.items.map((t) => (
              <tr key={t.id} className="hover:bg-ivory-50/60 transition">
                <td className="p-4 font-medium text-espresso-900">
                  {t.customerName}
                </td>
                <td className="p-4 text-espresso-700/80 max-w-md truncate">
                  {t.contentEn}
                </td>
                <td className="p-4 font-medium text-amber-500">
                  ★ {t.rating || 5}
                </td>
                <td className="p-4">
                  <StatusBadge status={t.status} />
                </td>
                <td className="p-4 text-espresso-700/50">
                  {formatDate(t.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}