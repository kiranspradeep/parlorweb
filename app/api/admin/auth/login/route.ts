import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { setAdminSessionCookie, signAdminToken } from '@/lib/auth';
import { checkRateLimit, resetRateLimit } from '@/lib/rate-limit';
import { loginSchema } from '@/lib/validations';

export async function POST(req: NextRequest) {
  try {
    // 1. Get client IP for rate limiting
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      'anonymous';

    // 2. Enforce Rate Limiting (5 failed attempts per 15 minutes)
    const rateCheck = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000);
    if (!rateCheck.success) {
      const minutesLeft = Math.ceil(rateCheck.resetInMs / 60000);
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Please try again in ${minutesLeft} minute${
            minutesLeft > 1 ? 's' : ''
          }.`,
        },
        { status: 429 }
      );
    }

    // 3. Validate request body with Zod
    const body = await req.json();
    const parseResult = loginSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || 'Invalid credentials' },
        { status: 400 }
      );
    }

    const { email, password } = parseResult.data;

    // 4. Find user in database
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 5. Verify password hash
    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 6. Reset rate limit on successful authentication
    resetRateLimit(`admin-login:${ip}`);

    // 7. Sign JWT and store in secure HTTP-only cookie
    const token = await signAdminToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    await setAdminSessionCookie(token);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'An unexpected authentication error occurred' },
      { status: 500 }
    );
  }
}