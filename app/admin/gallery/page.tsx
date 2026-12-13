import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { getGalleryItems } from '@/services/content.service';
import { getCategoryLabel } from '@/lib/site';
import { StatusBadge } from '@/components/admin/StatusBadge';

export default async function AdminGalleryListPage() {
  const result = await getGalleryItems({ pageSize: 50 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-champagne-200">
        <div>
          <h1 className="font-serif text-2xl font-medium text-espresso-900">
            Photo Gallery
          </h1>
          <p className="text-xs text-espresso-700/60 mt-1">
            Browse and manage all published and draft parlour photos.
          </p>
        </div>
        <Link
          href="/admin/gallery/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-espresso-900 text-ivory-50 text-xs font-medium hover:bg-espresso-800 transition"
        >
          <Plus className="w-4 h-4 text-rose-300" />
          <span>Upload Image</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {result.items.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white rounded-2xl border border-champagne-200/80 overflow-hidden shadow-editorial"
          >
            <div className="relative aspect-square w-full bg-champagne-100">
              <Image
                src={item.imageUrl}
                alt={item.titleEn || 'Gallery image'}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute top-2 right-2">
                <StatusBadge status={item.status} />
              </div>
            </div>
            <div className="p-3">
              <p className="text-xs font-medium text-espresso-900 truncate">
                {item.titleEn || 'Untitled Entry'}
              </p>
              <p className="text-[11px] text-espresso-700/60 mt-0.5">
                {getCategoryLabel(item.category, 'en')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}