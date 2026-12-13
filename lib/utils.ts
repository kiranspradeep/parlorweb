import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Locale } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Safely returns localized text.
 * If locale is 'ml' and the Malayalam field is null, undefined, or whitespace,
 * it automatically falls back to the English text so no blank content ever appears.
 */
export function getLocalizedText(
  textEn: string | null | undefined,
  textMl: string | null | undefined,
  locale: Locale | string
): string {
  const cleanEn = textEn?.trim() || '';
  const cleanMl = textMl?.trim() || '';

  if (locale === 'ml') {
    return cleanMl.length > 0 ? cleanMl : cleanEn;
  }

  return cleanEn.length > 0 ? cleanEn : cleanMl;
}

export function formatDate(date: Date | string, locale: Locale = 'en'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale === 'ml' ? 'ml-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}