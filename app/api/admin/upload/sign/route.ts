import { NextRequest, NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { generateCloudinarySignature } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    // 1. Verify admin session
    await requireAdminSession();

    // 2. Parse target folder (e.g. 'works', 'gallery', 'testimonials')
    const body = await req.json().catch(() => ({}));
    const subfolder = typeof body.folder === 'string' ? body.folder : 'general';

    // 3. Generate secure signature
    const signatureData = generateCloudinarySignature(subfolder);

    return NextResponse.json(signatureData);
  } catch (error) {
    console.error('Cloudinary signature error:', error);
    return NextResponse.json(
      { error: 'Unauthorized or Cloudinary configuration missing' },
      { status: 401 }
    );
  }
}