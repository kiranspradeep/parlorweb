import { WorkCategory } from '@prisma/client';
import { Locale } from '@/types';

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://beauty-style.vercel.app',
  businessName: {
    en: process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Beauty & Style',
    ml: process.env.NEXT_PUBLIC_BUSINESS_NAME_ML || 'ബ്യൂട്ടി & സ്റ്റൈൽ',
  },
  ownerName: {
    en: process.env.NEXT_PUBLIC_OWNER_NAME || 'Seena',
    ml: process.env.NEXT_PUBLIC_OWNER_NAME_ML || 'സീന',
  },
  location: {
    city: {
      en: process.env.NEXT_PUBLIC_CITY || 'Koyilandy, Kozhikode',
      ml: process.env.NEXT_PUBLIC_CITY_ML || 'കൊയിലാണ്ടി, കോഴിക്കോട്',
    },
    state: {
      en: process.env.NEXT_PUBLIC_STATE || 'Kerala',
      ml: process.env.NEXT_PUBLIC_STATE_ML || 'കേരളം',
    },
    pincode: process.env.NEXT_PUBLIC_PINCODE || '673305',
    address: {
      en:
        process.env.NEXT_PUBLIC_ADDRESS_EN ||
        'Koyilandy, Kozhikode, Kerala - 673305',
      ml:
        process.env.NEXT_PUBLIC_ADDRESS_ML ||
        'കൊയിലാണ്ടി, കോഴിക്കോട്, കേരളം - 673305',
    },
    coordinates: {
      lat: 11.447062,
      lng: 75.686648,
    },
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE || '+91 94005 03379',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919400503379',
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      'https://www.instagram.com/_beauty_style2023/',
    instagramHandle:
      process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || '@_beauty_style2023',
    mapsLink:
      process.env.NEXT_PUBLIC_MAPS_LINK ||
      'https://maps.app.goo.gl/PQaQtFQoF65C6ou49',
    mapsEmbedUrl:
      process.env.NEXT_PUBLIC_MAPS_EMBED_URL ||
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.454811940945!2d75.68664777356229!3d11.447062046468869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6899b6e7602cf%3A0xd84acc9182766e29!2sBeauty%20%26%20Style%20(%20koyilandy)!5e0!3m2!1sen!2sin!4v1797149997718!5m2!1sen!2sin',
  },
  workingHours: {
    en:
      process.env.NEXT_PUBLIC_WORKING_HOURS_EN ||
      'Mon - Sat: 9:30 AM – 6:00 PM (Opens early on client request). Sunday: Regular parlour closed, Open ALL DAY for Bridal Makeup bookings.',
    ml:
      process.env.NEXT_PUBLIC_WORKING_HOURS_ML ||
      'തിങ്കൾ - ശനി: രാവിലെ 9:30 – വൈകുന്നേരം 6:00 (ആവശ്യാനുസരണം നേരത്തെ തുറക്കുന്നതാണ്). ഞായർ: ബ്രൈഡൽ മേക്കപ്പ് ബുക്കിംഗുകൾക്ക് മുഴുവൻ സമയവും ലഭ്യമാണ്.',
  },
  seoKeywords: [
    'Bridal makeup artist in Kozhikode',
    'Bridal makeup artist in Koyilandy',
    'Best bridal makeup artist in Kerala',
    'Beauty parlour in Koyilandy',
    'Beauty parlour in Kozhikode',
    'Bridal jewellery rental in Kozhikode',
    'Rental ornaments in Koyilandy',
    'Hindu Christian Muslim bridal makeup Kerala',
    'Skin and hair treatments Koyilandy',
  ],
};

export function getBusinessName(locale: Locale = 'en'): string {
  return locale === 'ml'
    ? siteConfig.businessName.ml || siteConfig.businessName.en
    : siteConfig.businessName.en;
}

export function getOwnerName(locale: Locale = 'en'): string {
  return locale === 'ml'
    ? siteConfig.ownerName.ml || siteConfig.ownerName.en
    : siteConfig.ownerName.en;
}

export const WORK_CATEGORIES: {
  value: WorkCategory;
  labelEn: string;
  labelMl: string;
}[] = [
  {
    value: 'BRIDAL',
    labelEn: 'Bridal Makeup',
    labelMl: 'ബ്രൈഡൽ മേക്കപ്പ്',
  },
  {
    value: 'ENGAGEMENT',
    labelEn: 'Engagement Makeup',
    labelMl: 'എൻഗേജ്മെന്റ് മേക്കപ്പ്',
  },
  {
    value: 'RECEPTION',
    labelEn: 'Reception Makeup',
    labelMl: 'റിസപ്ഷൻ മേക്കപ്പ്',
  },
  {
    value: 'PARTY',
    labelEn: 'Party & Guest Makeup',
    labelMl: 'പാർട്ടി മേക്കപ്പ്',
  },
  {
    value: 'JEWELLERY_RENTAL',
    labelEn: 'Bridal Rental Ornaments',
    labelMl: 'വാടക ആഭരണങ്ങൾ (Rental Ornaments)',
  },
  {
    value: 'HAIRSTYLING',
    labelEn: 'Hairstyling',
    labelMl: 'ഹെയർസ്റ്റൈലിംഗ്',
  },
  {
    value: 'SAREE_DRAPING',
    labelEn: 'Saree Draping',
    labelMl: 'സാരി ഡ്രേപ്പിംഗ്',
  },
  {
    value: 'HAIR_TREATMENT',
    labelEn: 'Hair Treatments',
    labelMl: 'ഹെയർ ട്രീറ്റ്‌മെന്റുകൾ',
  },
  {
    value: 'SKIN_TREATMENT',
    labelEn: 'Face & Skin Treatments',
    labelMl: 'ഫേസ് & സ്കിൻ ട്രീറ്റ്‌മെന്റുകൾ',
  },
  {
    value: 'OTHER',
    labelEn: 'Other Beauty Services',
    labelMl: 'മറ്റ് സേവനങ്ങൾ',
  },
];

export function getCategoryLabel(
  category: WorkCategory,
  locale: Locale = 'en'
): string {
  const found = WORK_CATEGORIES.find((c) => c.value === category);
  if (!found) return category;
  return locale === 'ml' ? found.labelMl : found.labelEn;
}