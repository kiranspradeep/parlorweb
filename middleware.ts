import { NextRequest, NextResponse } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { verifyMiddlewareAdmin } from '@/lib/auth';
import { routing } from '@/i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ==========================================================================
  // 1. ADMIN DASHBOARD ROUTE GUARDS
  // ==========================================================================
  if (pathname.startsWith('/admin')) {
    const session = await verifyMiddlewareAdmin(req);
    const isLoginPage = pathname === '/admin/login';

    // If logged in and visiting /admin/login -> redirect to /admin dashboard
    if (isLoginPage && session?.role === 'ADMIN') {
      const dashboardUrl = new URL('/admin', req.url);
      return NextResponse.redirect(dashboardUrl);
    }

    // If NOT logged in and trying to access /admin or /admin/* -> redirect to /admin/login
    if (!isLoginPage && (!session || session.role !== 'ADMIN')) {
      const loginUrl = new URL('/admin/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // ==========================================================================
  // 2. API ROUTES & STATIC ASSETS (Bypass i18n middleware)
  // ==========================================================================
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // ==========================================================================
  // 3. PUBLIC MULTILINGUAL SITE (/en, /ml)
  // ==========================================================================
  return intlMiddleware(req);
}

export const config = {
  matcher: [
    // Match all pathnames except static files
    '/((?!_next|_vercel|.*\\..*).*)',
  ],
};