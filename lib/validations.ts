import { z } from 'zod';

export const contentStatusSchema = z.enum(['DRAFT', 'PUBLISHED']);

export const workCategorySchema = z.enum([
  'BRIDAL',
  'ENGAGEMENT',
  'RECEPTION',
  'PARTY',
  'HAIRSTYLING',
  'SAREE_DRAPING',
  'HAIR_TREATMENT',
  'SKIN_TREATMENT',
  'JEWELLERY_RENTAL',
  'OTHER',
]);

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const testimonialSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Customer name must be at least 2 characters')
    .max(100, 'Customer name is too long'),
  contentEn: z
    .string()
    .trim()
    .min(5, 'English testimonial must be at least 5 characters')
    .max(2000, 'Testimonial is too long'),
  contentMl: z
    .string()
    .trim()
    .max(2000, 'Malayalam testimonial is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  imageUrl: z
    .string()
    .url('Invalid image URL')
    .optional()
    .nullable()
    .or(z.literal(''))
    .transform((v) => (v && v.length > 0 ? v : null)),
  cloudinaryPublicId: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  status: contentStatusSchema.default('DRAFT'),
  displayOrder: z.coerce.number().int().default(0),
});

export const supportingImageSchema = z.object({
  imageUrl: z.string().url('Invalid supporting image URL'),
  cloudinaryPublicId: z.string().min(1, 'Missing Cloudinary public ID'),
  captionEn: z.string().optional().nullable(),
  captionMl: z.string().optional().nullable(),
  displayOrder: z.coerce.number().int().default(0),
});

export const makeupWorkSchema = z.object({
  titleEn: z
    .string()
    .trim()
    .min(2, 'English title is required')
    .max(160, 'Title is too long'),
  titleMl: z
    .string()
    .trim()
    .max(160, 'Malayalam title is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  descriptionEn: z
    .string()
    .trim()
    .max(3000, 'Description is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  descriptionMl: z
    .string()
    .trim()
    .max(3000, 'Malayalam description is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  category: workCategorySchema.default('BRIDAL'),
  coverImageUrl: z.string().url('Cover image is required'),
  cloudinaryPublicId: z.string().min(1, 'Cover image public ID is required'),
  featured: z.coerce.boolean().default(false),
  status: contentStatusSchema.default('DRAFT'),
  displayOrder: z.coerce.number().int().default(0),
  images: z.array(supportingImageSchema).optional().default([]),
});

export const gallerySubImageSchema = z.object({
  imageUrl: z.string().url('Invalid image URL'),
  cloudinaryPublicId: z.string().min(1, 'Missing Cloudinary public ID'),
  displayOrder: z.coerce.number().int().default(0),
});

export const galleryItemSchema = z.object({
  titleEn: z
    .string()
    .trim()
    .max(160, 'Title is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  titleMl: z
    .string()
    .trim()
    .max(160, 'Malayalam title is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  descriptionEn: z
    .string()
    .trim()
    .max(2000, 'Description is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  descriptionMl: z
    .string()
    .trim()
    .max(2000, 'Malayalam description is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  imageUrl: z.string().url('Primary image is required'),
  cloudinaryPublicId: z.string().min(1, 'Primary image public ID is required'),
  category: workCategorySchema.default('BRIDAL'),
  status: contentStatusSchema.default('DRAFT'),
  displayOrder: z.coerce.number().int().default(0),
  images: z.array(gallerySubImageSchema).optional().default([]),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type MakeupWorkInput = z.infer<typeof makeupWorkSchema>;
export type GalleryItemInput = z.infer<typeof galleryItemSchema>;