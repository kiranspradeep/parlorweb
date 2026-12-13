import {
  ContentStatus,
  GalleryItem,
  GallerySubImage,
  MakeupWork,
  Testimonial,
  WorkCategory,
  WorkImage,
} from '@prisma/client';

export type Locale = 'en' | 'ml';

export type MakeupWorkWithImages = MakeupWork & {
  images: WorkImage[];
};

export type GalleryItemWithImages = GalleryItem & {
  images: GallerySubImage[];
};

export type {
  Testimonial,
  MakeupWork,
  WorkImage,
  GalleryItem,
  GallerySubImage,
  ContentStatus,
  WorkCategory,
};

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ContentFilterParams {
  search?: string;
  category?: WorkCategory | 'ALL';
  status?: ContentStatus | 'ALL';
  featured?: boolean;
  page?: number;
  pageSize?: number;
}

export interface DashboardOverviewStats {
  totalTestimonials: number;
  publishedTestimonials: number;
  draftTestimonials: number;
  totalWorks: number;
  publishedWorks: number;
  draftWorks: number;
  totalGalleryItems: number;
  publishedGalleryItems: number;
  draftGalleryItems: number;
  recentTestimonials: Testimonial[];
  recentWorks: MakeupWorkWithImages[];
  recentGallery: GalleryItemWithImages[];
}