import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify, SignJWT } from 'jose';
import { prisma } from '@/lib/db';

const COOKIE_NAME = 'beauty_style_admin_session';
const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'beauty-and-style-fallback-super-secret-key-32ch'
);

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string | null;
  role: 'ADMIN';
}

/**
 * Encrypts payload into a signed JWT valid for 7 days.
 */
export async function signAdminToken(payload: AdminSessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET_KEY);
}

/**
 * Verifies a JWT token string.
 */
export async function verifyAdminToken(token: string): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY, {
      algorithms: ['HS256'],
    });
    return payload as unknown as AdminSessionPayload;
  } catch {
    return null;
  }
}

/**
 * Sets the secure HTTP-only session cookie.
 */
export async function setAdminSessionCookie(token: string): Promise<void> {
  const cookieStore = cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

/**
 * Clears the session cookie on logout.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Retrieves the current admin session from server components or actions.
 */
export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

/**
 * Strict server-side authorization check.
 * Throws an error or returns the user if verified.
 */
export async function requireAdminSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session || session.role !== 'ADMIN') {
    throw new Error('UNAUTHORIZED_ADMIN_ACCESS');
  }

  // Double check user still exists in database
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, role: true },
  });

  if (!user || user.role !== 'ADMIN') {
    throw new Error('INVALID_ADMIN_ACCOUNT');
  }

  return session;
}

/**
 * Helper to inspect session directly from an edge NextRequest in Middleware.
 */
export async function verifyMiddlewareAdmin(req: NextRequest): Promise<AdminSessionPayload | null> {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}