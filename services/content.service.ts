import { Prisma, Testimonial } from '@prisma/client';
import { prisma } from '@/lib/db';
import {
  ContentFilterParams,
  DashboardOverviewStats,
  GalleryItemWithImages,
  MakeupWorkWithImages,
  PaginatedResult,
} from '@/types';

// ============================================================================
// DASHBOARD OVERVIEW STATS
// ============================================================================
export async function getDashboardOverviewStats(): Promise<DashboardOverviewStats> {
  const [
    totalTestimonials,
    publishedTestimonials,
    draftTestimonials,
    totalWorks,
    publishedWorks,
    draftWorks,
    totalGalleryItems,
    publishedGalleryItems,
    draftGalleryItems,
    recentTestimonials,
    recentWorks,
    recentGallery,
  ] = await Promise.all([
    prisma.testimonial.count(),
    prisma.testimonial.count({ where: { status: 'PUBLISHED' } }),
    prisma.testimonial.count({ where: { status: 'DRAFT' } }),
    prisma.makeupWork.count(),
    prisma.makeupWork.count({ where: { status: 'PUBLISHED' } }),
    prisma.makeupWork.count({ where: { status: 'DRAFT' } }),
    prisma.galleryItem.count(),
    prisma.galleryItem.count({ where: { status: 'PUBLISHED' } }),
    prisma.galleryItem.count({ where: { status: 'DRAFT' } }),
    prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.makeupWork.findMany({
      include: { images: { orderBy: { displayOrder: 'asc' } } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.galleryItem.findMany({
      include: { images: { orderBy: { displayOrder: 'asc' } } },
      orderBy: { createdAt: 'desc' },
      take: 6,
    }),
  ]);

  return {
    totalTestimonials,
    publishedTestimonials,
    draftTestimonials,
    totalWorks,
    publishedWorks,
    draftWorks,
    totalGalleryItems,
    publishedGalleryItems,
    draftGalleryItems,
    recentTestimonials,
    recentWorks,
    recentGallery,
  };
}

// ============================================================================
// TESTIMONIALS QUERIES
// ============================================================================
export async function getTestimonials(
  params: ContentFilterParams = {}
): Promise<PaginatedResult<Testimonial>> {
  const { search, status = 'ALL', page = 1, pageSize = 12 } = params;

  const where: Prisma.TestimonialWhereInput = {};

  if (status !== 'ALL') {
    where.status = status;
  }

  if (search && search.trim() !== '') {
    const q = search.trim();
    where.OR = [
      { customerName: { contains: q, mode: 'insensitive' } },
      { contentEn: { contains: q, mode: 'insensitive' } },
      { contentMl: { contains: q, mode: 'insensitive' } },
    ];
  }

  const [total, items] = await Promise.all([
    prisma.testimonial.count({ where }),
    prisma.testimonial.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getPublishedTestimonials(limit?: number): Promise<Testimonial[]> {
  return prisma.testimonial.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    ...(limit ? { take: limit } : {}),
  });
}

// ============================================================================
// MAKEUP WORKS QUERIES
// ============================================================================
export async function getMakeupWorks(
  params: ContentFilterParams = {}
): Promise<PaginatedResult<MakeupWorkWithImages>> {
  const {
    search,
    category = 'ALL',
    status = 'ALL',
    featured,
    page = 1,
    pageSize = 12,
  } = params;

  const where: Prisma.MakeupWorkWhereInput = {};

  if (status !== 'ALL') {
    where.status = status;
  }

  if (category !== 'ALL') {
    where.category = category;
  }

  if (typeof featured === 'boolean') {
    where.featured = featured;
  }

  if (search && search.trim() !== '') {
    const q = search.trim();
    where.OR = [
      { titleEn: { contains: q, mode: 'insensitive' } },
      { titleMl: { contains: q, mode: 'insensitive' } },
      { descriptionEn: { contains: q, mode: 'insensitive' } },
      { descriptionMl: { contains: q, mode: 'insensitive' } },
    ];
  }

  const [total, items] = await Promise.all([
    prisma.makeupWork.count({ where }),
    prisma.makeupWork.findMany({
      where,
      include: { images: { orderBy: { displayOrder: 'asc' } } },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getPublishedMakeupWorks(options?: {
  category?: ContentFilterParams['category'];
  featured?: boolean;
  limit?: number;
}): Promise<MakeupWorkWithImages[]> {
  const where: Prisma.MakeupWorkWhereInput = {
    status: 'PUBLISHED',
  };

  if (options?.category && options.category !== 'ALL') {
    where.category = options.category;
  }

  if (typeof options?.featured === 'boolean') {
    where.featured = options.featured;
  }

  return prisma.makeupWork.findMany({
    where,
    include: { images: { orderBy: { displayOrder: 'asc' } } },
    orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    ...(options?.limit ? { take: options.limit } : {}),
  });
}

// ============================================================================
// GALLERY QUERIES
// ============================================================================
export async function getGalleryItems(
  params: ContentFilterParams = {}
): Promise<PaginatedResult<GalleryItemWithImages>> {
  const {
    search,
    category = 'ALL',
    status = 'ALL',
    page = 1,
    pageSize = 16,
  } = params;

  const where: Prisma.GalleryItemWhereInput = {};

  if (status !== 'ALL') {
    where.status = status;
  }

  if (category !== 'ALL') {
    where.category = category;
  }

  if (search && search.trim() !== '') {
    const q = search.trim();
    where.OR = [
      { titleEn: { contains: q, mode: 'insensitive' } },
      { titleMl: { contains: q, mode: 'insensitive' } },
      { descriptionEn: { contains: q, mode: 'insensitive' } },
      { descriptionMl: { contains: q, mode: 'insensitive' } },
    ];
  }

  const [total, items] = await Promise.all([
    prisma.galleryItem.count({ where }),
    prisma.galleryItem.findMany({
      where,
      include: { images: { orderBy: { displayOrder: 'asc' } } },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getPublishedGalleryItems(options?: {
  category?: ContentFilterParams['category'];
  limit?: number;
}): Promise<GalleryItemWithImages[]> {
  const where: Prisma.GalleryItemWhereInput = {
    status: 'PUBLISHED',
  };

  if (options?.category && options.category !== 'ALL') {
    where.category = options.category;
  }

  return prisma.galleryItem.findMany({
    where,
    include: { images: { orderBy: { displayOrder: 'asc' } } },
    orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    ...(options?.limit ? { take: options.limit } : {}),
  });
}