import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export interface SignedUploadParams {
  timestamp: number;
  signature: string;
  apiKey: string;
  cloudName: string;
  folder: string;
}

/**
 * Generates a signed payload for secure direct-to-Cloudinary uploads from browser.
 */
export function generateCloudinarySignature(
  subfolder: string = 'general'
): SignedUploadParams {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const baseFolder = process.env.CLOUDINARY_FOLDER || 'beauty-and-style';
  const folder = `${baseFolder}/${subfolder}`;

  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp,
      folder,
    },
    process.env.CLOUDINARY_API_SECRET!
  );

  return {
    timestamp,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    folder,
  };
}

/**
 * Deletes an image from Cloudinary using its publicId.
 */
export async function deleteCloudinaryAsset(publicId: string): Promise<boolean> {
  if (!publicId || publicId.startsWith('seed/')) {
    // Don't attempt to delete seed/placeholder images
    return true;
  }

  try {
    const res = await cloudinary.uploader.destroy(publicId);
    return res.result === 'ok';
  } catch (error) {
    console.error(`Failed to delete Cloudinary asset ${publicId}:`, error);
    return false;
  }
}

/**
 * Generates an optimized Cloudinary delivery URL with auto format and quality.
 */
export function getOptimizedImageUrl(
  publicId: string,
  options?: { width?: number; height?: number; crop?: string }
): string {
  if (!publicId) return '';
  if (publicId.startsWith('http://') || publicId.startsWith('https://')) {
    return publicId;
  }

  return cloudinary.url(publicId, {
    secure: true,
    quality: 'auto',
    fetch_format: 'auto',
    width: options?.width,
    height: options?.height,
    crop: options?.crop || 'fill',
  });
}

export { cloudinary };