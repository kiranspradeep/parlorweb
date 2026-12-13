import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Beauty & Style database...');

  // 1. Seed Admin User
  const adminEmail = (
    process.env.ADMIN_EMAIL || 'admin@beautyandstyle.in'
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'ChangeMe@2025!';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      name: process.env.NEXT_PUBLIC_OWNER_NAME || 'Seena',
      role: 'ADMIN',
    },
    create: {
      email: adminEmail,
      passwordHash,
      name: process.env.NEXT_PUBLIC_OWNER_NAME || 'Seena',
      role: 'ADMIN',
    },
  });

  console.log(`✅ Admin user ready: ${admin.email}`);

  // 2. Seed Initial Testimonials (if none exist)
  const existingTestimonials = await prisma.testimonial.count();
  if (existingTestimonials === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          customerName: 'Anjali Nair',
          contentEn:
            'Seena chechi did my Hindu bridal makeup and saree draping in Koyilandy. The look stayed fresh and natural from morning muhurtham till evening reception. Highly recommend Beauty & Style!',
          contentMl:
            'കൊയിലാണ്ടിയിലെ എന്റെ വിവാഹത്തിന് സീന ചേച്ചിയാണ് ബ്രൈഡൽ മേക്കപ്പും സാരി ഡ്രേപ്പിംഗും ചെയ്തത്. രാവിലെ മുഹൂർത്തം മുതൽ വൈകുന്നേരം വരെ മേക്കപ്പ് വളരെ മനോഹരമായി നിലനിന്നു. ഒത്തിരി നന്ദി!',
          rating: 5,
          status: 'PUBLISHED',
          displayOrder: 1,
        },
        {
          customerName: 'Fathima Shahana',
          contentEn:
            'Booked both my Nikkah makeup and bridal rental ornaments from Beauty & Style. Their collection of bangles, chokers, and necklaces is stunning and very well maintained.',
          contentMl:
            'എന്റെ നിക്കാഹ് മേക്കപ്പും വാടക ആഭരണങ്ങളും ബ്യൂട്ടി & സ്റ്റൈലിൽ നിന്നാണ് എടുത്തത്. വളകളുടെയും മാലകളുടെയും അതിമനോഹരമായ കളക്ഷനാണ് ഇവിടെയുള്ളത്.',
          rating: 5,
          status: 'PUBLISHED',
          displayOrder: 2,
        },
        {
          customerName: 'Sneha Rajeev',
          contentEn:
            'My go-to parlour in Kozhikode for pre-bridal skin treatments and hair spa. Seena chechi gives personal attention to every client and uses top quality products.',
          contentMl:
            'ഫേഷ്യൽ, ഹെയർ സ്പാ എന്നിവയ്ക്കായി ഞാൻ സ്ഥിരമായി എത്തുന്ന പാർലറാണ് ബ്യൂട്ടി & സ്റ്റൈൽ. ഓരോ കസ്റ്റമർക്കും മികച്ച പരിചരണമാണ് സീന ചേച്ചി നൽകുന്നത്.',
          rating: 5,
          status: 'PUBLISHED',
          displayOrder: 3,
        },
      ],
    });
    console.log('✅ Seeded 3 bilingual testimonials.');
  }

  // 3. Seed Initial Makeup Works (if none exist)
  const existingWorks = await prisma.makeupWork.count();
  if (existingWorks === 0) {
    const work1 = await prisma.makeupWork.create({
      data: {
        titleEn: 'Traditional Kerala Kasavu Bridal Look',
        titleMl: 'പരമ്പരാഗത കേരള ബ്രൈഡൽ മേക്കപ്പ്',
        descriptionEn:
          'Luminous HD bridal glow paired with traditional temple jewellery, jasmine hair styling, and flawless Kasavu saree draping.',
        descriptionMl:
          'പരമ്പരാഗത ആഭരണങ്ങളും മുല്ലപ്പൂ ഹെയർസ്റ്റൈലിംഗും കസവ് സാരി ഡ്രേപ്പിംഗും ചേർന്ന മനോഹരമായ കേരള ബ്രൈഡൽ ലുക്ക്.',
        category: 'BRIDAL',
        coverImageUrl:
          'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80',
        cloudinaryPublicId: 'seed/bridal-traditional-1',
        featured: true,
        status: 'PUBLISHED',
        displayOrder: 1,
        images: {
          create: [
            {
              imageUrl:
                'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
              cloudinaryPublicId: 'seed/bridal-traditional-1-sub1',
              captionEn: 'Close-up HD skin finish',
              captionMl: 'എച്ച്.ഡി മേക്കപ്പ് ഫിനിഷ്',
              displayOrder: 1,
            },
          ],
        },
      },
    });

    await prisma.makeupWork.createMany({
      data: [
        {
          titleEn: 'Royal Bridal Jewellery & Ornaments Rental Set',
          titleMl: 'ബ്രൈഡൽ വാടക ആഭരണങ്ങളുടെ ശേഖരം',
          descriptionEn:
            'Handpicked antique gold-finish chokers, layered harams, bangles, and earrings available for in-store selection and pickup at Koyilandy.',
          descriptionMl:
            'വിവാഹത്തിനായി ആന്റിക് ചോക്കറുകൾ, മാലകൾ, വളകൾ, കമ്മലുകൾ എന്നിവ കൊയിലാണ്ടിയിലെ ഞങ്ങളുടെ പാർലറിൽ നേരിട്ടെത്തി തിരഞ്ഞെടുക്കാം.',
          category: 'JEWELLERY_RENTAL',
          coverImageUrl:
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
          cloudinaryPublicId: 'seed/jewellery-rental-1',
          featured: true,
          status: 'PUBLISHED',
          displayOrder: 2,
        },
        {
          titleEn: 'Soft Glam Engagement & Reception Makeover',
          titleMl: 'സോഫ്റ്റ് ഗ്ലാം എൻഗേജ്മെന്റ് & റിസപ്ഷൻ മേക്കപ്പ്',
          descriptionEn:
            'Dewy skin finish, soft rose-gold eye makeup, and elegant floral hairstyling tailored for evening receptions and engagements.',
          descriptionMl:
            'എൻഗേജ്മെന്റ്, റിസപ്ഷൻ ചടങ്ങുകൾക്ക് അനുയോജ്യമായ സോഫ്റ്റ് ഗ്ലാം മേക്കപ്പും ഹെയർസ്റ്റൈലിംഗും.',
          category: 'ENGAGEMENT',
          coverImageUrl:
            'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
          cloudinaryPublicId: 'seed/engagement-glam-1',
          featured: true,
          status: 'PUBLISHED',
          displayOrder: 3,
        },
        {
          titleEn: 'Bridal Skin Prep & Advanced Hydra Facial',
          titleMl: 'ബ്രൈഡൽ സ്കിൻ ട്രീറ്റ്‌മെന്റും ഫേഷ്യലും',
          descriptionEn:
            'Customized facial and skin brightening treatments for a natural radiant glow ahead of your wedding day.',
          descriptionMl:
            'വിവാഹത്തിന് മുമ്പായി ചർമ്മത്തിന് തിളക്കവും ആരോഗ്യവും നൽകുന്ന പ്രത്യേക ഫേസ് ട്രീറ്റ്‌മെന്റുകൾ.',
          category: 'SKIN_TREATMENT',
          coverImageUrl:
            'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
          cloudinaryPublicId: 'seed/skin-treatment-1',
          featured: false,
          status: 'PUBLISHED',
          displayOrder: 4,
        },
      ],
    });

    console.log(`✅ Seeded makeup works (including ${work1.titleEn}).`);
  }

  // 4. Seed Initial Gallery Items (if none exist)
  const existingGallery = await prisma.galleryItem.count();
  if (existingGallery === 0) {
    await prisma.galleryItem.create({
      data: {
        titleEn: 'Bridal Makeover & Hair Adornment',
        titleMl: 'ബ്രൈഡൽ മേക്കപ്പും ഹെയർ സ്റ്റൈലിംഗും',
        descriptionEn: 'Complete bridal transformation at Beauty & Style, Koyilandy.',
        descriptionMl: 'ബ്യൂട്ടി & സ്റ്റൈൽ കൊയിലാണ്ടിയിലെ ബ്രൈഡൽ മേക്കപ്പ്.',
        imageUrl:
          'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80',
        cloudinaryPublicId: 'seed/gallery-1',
        category: 'BRIDAL',
        status: 'PUBLISHED',
        displayOrder: 1,
        images: {
          create: [
            {
              imageUrl:
                'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
              cloudinaryPublicId: 'seed/gallery-1-sub1',
              displayOrder: 1,
            },
          ],
        },
      },
    });

    await prisma.galleryItem.createMany({
      data: [
        {
          titleEn: 'Bridal Rental Jewellery Collection',
          titleMl: 'വാടക ആഭരണങ്ങളുടെ ശേഖരം',
          descriptionEn: 'Bangles, chokers, chains, and earrings available for rent.',
          descriptionMl: 'വളകൾ, മാലകൾ, ചോക്കറുകൾ, കമ്മലുകൾ എന്നിവ വാടകയ്ക്ക്.',
          imageUrl:
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
          cloudinaryPublicId: 'seed/gallery-2',
          category: 'JEWELLERY_RENTAL',
          status: 'PUBLISHED',
          displayOrder: 2,
        },
        {
          titleEn: 'Professional Hair Spa & Styling',
          titleMl: 'ഹെയർ സ്പാ & സ്റ്റൈലിംഗ്',
          descriptionEn: 'All kinds of hair treatments and smoothing care.',
          descriptionMl: 'എല്ലാവിധ ഹെയർ ട്രീറ്റ്‌മെന്റുകളും.',
          imageUrl:
            'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
          cloudinaryPublicId: 'seed/gallery-3',
          category: 'HAIR_TREATMENT',
          status: 'PUBLISHED',
          displayOrder: 3,
        },
      ],
    });

    console.log('✅ Seeded initial gallery items.');
  }

  console.log('✨ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });