import { getBusinessName, siteConfig } from '@/lib/site';
import { Locale } from '@/types';

interface WhatsAppMessageOptions {
  locale?: Locale;
  serviceName?: string;
  workTitle?: string;
  isBridal?: boolean;
  isRental?: boolean;
  customMessage?: string;
}

export function getWhatsAppUrl(options: WhatsAppMessageOptions = {}): string {
  const {
    locale = 'en',
    serviceName,
    workTitle,
    isBridal,
    isRental,
    customMessage,
  } = options;

  const businessName = getBusinessName(locale);
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, '');

  let message = '';

  if (customMessage) {
    message = customMessage;
  } else if (isBridal) {
    message =
      locale === 'ml'
        ? `നമസ്കാരം ${businessName}, ബ്രൈഡൽ മേക്കപ്പ് ബുക്കിംഗിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ അറിയാൻ ഞാൻ ആഗ്രഹിക്കുന്നു.`
        : `Hello ${businessName}, I would like to enquire about Bridal Makeup availability and packages.`;
  } else if (isRental) {
    message =
      locale === 'ml'
        ? `നമസ്കാരം ${businessName}, ബ്രൈഡൽ വാടക ആഭരണങ്ങളെക്കുറിച്ചുള്ള (Rental Ornaments) വിവരങ്ങൾ അറിയാൻ ഞാൻ ആഗ്രഹിക്കുന്നു.`
        : `Hello ${businessName}, I would like to enquire about Bridal Jewellery & Ornaments Rental (in-store pickup at Koyilandy).`;
  } else if (serviceName) {
    message =
      locale === 'ml'
        ? `നമസ്കാരം ${businessName}, "${serviceName}" സേവനത്തെക്കുറിച്ചുള്ള വിവരങ്ങൾ അറിയാൻ ആഗ്രഹിക്കുന്നു.`
        : `Hello ${businessName}, I would like to enquire about your "${serviceName}" service.`;
  } else if (workTitle) {
    message =
      locale === 'ml'
        ? `നമസ്കാരം ${businessName}, നിങ്ങളുടെ വെബ്സൈറ്റിൽ കണ്ട "${workTitle}" എന്ന മേക്കപ്പ് വർക്കിനെക്കുറിച്ച് അറിയാൻ ആഗ്രഹിക്കുന്നു.`
        : `Hello ${businessName}, I saw "${workTitle}" on your website and would like to enquire about a similar look.`;
  } else {
    message =
      locale === 'ml'
        ? `നമസ്കാരം ${businessName}, നിങ്ങളുടെ ബ്യൂട്ടി പാർലർ സേവനങ്ങളെക്കുറിച്ച് അറിയാൻ ഞാൻ ആഗ്രഹിക്കുന്നു.`
        : `Hello ${businessName}, I would like to enquire about your makeup and beauty parlour services.`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}