import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  const currentLocale = routing.locales.includes(locale as 'en' | 'ml')
    ? locale
    : routing.defaultLocale;

  return {
    messages: (await import(`../messages/${currentLocale}.json`)).default,
  };
});