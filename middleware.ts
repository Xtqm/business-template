import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { env } from '@/lib/env';

export async function middleware(request: NextRequest) {
  // First, handle Supabase auth session updates
  let response = await updateSession(request);
  
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host');

  // Allowed paths that bypass tenant resolution
  const isApi = url.pathname.startsWith('/api');
  const isStatic = url.pathname.startsWith('/_next') || url.pathname.startsWith('/assets') || url.pathname.includes('.');
  const isAdmin = url.pathname.startsWith('/dashboard') || url.pathname.startsWith('/login') || url.pathname.startsWith('/settings');

  if (isApi || isStatic) {
    return response;
  }

  // Admin routing
  if (isAdmin) {
    return response;
  }

  // Tenant resolution
  let slug = '';
  const searchParamsSlug = url.searchParams.get('slug');

  if (searchParamsSlug) {
    // 1. Query parameter slug
    slug = searchParamsSlug;
  } else if (
    hostname === env.NEXT_PUBLIC_ADMIN_DOMAIN ||
    hostname === `www.${env.NEXT_PUBLIC_ADMIN_DOMAIN}` ||
    hostname === env.NEXT_PUBLIC_ROOT_DOMAIN ||
    hostname === `www.${env.NEXT_PUBLIC_ROOT_DOMAIN}`
  ) {
    // Exact domain match (e.g. localbase.app or localhost:3000)
    slug = env.DEV_BUSINESS_SLUG || 'demo-plumbing';
  } else if (hostname && hostname.endsWith(`.${env.NEXT_PUBLIC_ROOT_DOMAIN}`)) {
    // 3. Subdomain extraction
    slug = hostname.replace(`.${env.NEXT_PUBLIC_ROOT_DOMAIN}`, '');
  } else {
    // 2. Custom domain lookup (would happen via DB in resolveTenant)
    response.headers.set('x-custom-domain', hostname || '');
  }

  if (slug) {
    response.headers.set('x-business-slug', slug);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
