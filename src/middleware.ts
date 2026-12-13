import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { ADMIN_COOKIE, adminConfig, verifySessionToken } from '@/lib/admin/session';

const mode = () => (process.env.SITE_MODE === 'B' || process.env.SITE_MODE === 'C' ? process.env.SITE_MODE : 'A');

const timingSafeEqual = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

/** Mode A is private: HTTP basic auth. Fails closed if credentials are missing. */
const checkPreviewAuth = (request: NextRequest): NextResponse | null => {
  if (mode() !== 'A') return null;
  const user = process.env.PREVIEW_USER;
  const pass = process.env.PREVIEW_PASSWORD;
  if (!user || !pass) {
    if (process.env.NODE_ENV === 'development') return null;
    return new NextResponse('Private preview: access credentials are not configured.', { status: 503 });
  }
  const header = request.headers.get('authorization') ?? '';
  const [scheme, encoded] = header.split(' ');
  if (scheme === 'Basic' && encoded) {
    const decoded = atob(encoded);
    const sep = decoded.indexOf(':');
    if (sep > 0 && timingSafeEqual(decoded.slice(0, sep), user) && timingSafeEqual(decoded.slice(sep + 1), pass)) {
      return null;
    }
  }
  return new NextResponse('Authentication required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="CROW & GRAIN private preview", charset="UTF-8"' },
  });
};

const preferredLocale = (request: NextRequest) => {
  const cookie = request.cookies.get('cg-locale')?.value;
  if (isLocale(cookie)) return cookie;
  const accept = request.headers.get('accept-language') ?? '';
  for (const part of accept.split(',')) {
    const code = part.split(';')[0]?.trim().slice(0, 2).toLowerCase();
    if (isLocale(code)) return code;
  }
  return DEFAULT_LOCALE;
};

/**
 * /admin is protected by its own login (ADMIN_USER / ADMIN_PASSWORD), on top of
 * the mode A preview password. Fails closed when admin credentials are not set.
 */
const adminGate = async (request: NextRequest): Promise<NextResponse> => {
  const { pathname } = request.nextUrl;
  const config = adminConfig();
  const isLogin = pathname === '/admin/login';
  let response: NextResponse;
  if (!config.ready) {
    response = isLogin ? NextResponse.next() : NextResponse.redirect(new URL('/admin/login', request.url));
  } else {
    const ok = await verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value, config.user, config.secret);
    if (ok && isLogin) response = NextResponse.redirect(new URL('/admin', request.url));
    else if (ok || isLogin) response = NextResponse.next();
    else response = NextResponse.redirect(new URL('/admin/login', request.url));
  }
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  response.headers.set('Cache-Control', 'no-store');
  return response;
};

export async function middleware(request: NextRequest) {
  const denied = checkPreviewAuth(request);
  if (denied) return denied;

  const { pathname } = request.nextUrl;
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return adminGate(request);
  if (pathname.startsWith('/media/')) {
    const media = NextResponse.next();
    if (mode() !== 'C') media.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return media;
  }
  const first = pathname.split('/')[1];
  let response: NextResponse;

  if (pathname === '/robots.txt' || pathname === '/sitemap.xml') {
    response = NextResponse.next();
  } else if (!isLocale(first)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`;
    response = NextResponse.redirect(url);
  } else {
    response = NextResponse.next();
    response.headers.set('x-cg-locale', first);
  }

  // Indexing is blocked in every pre-launch mode (brief §42, §44).
  if (mode() !== 'C') response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return response;
}

export const config = {
  matcher: ['/((?!_next|api|brand|favicon.ico|icon.png|apple-icon.png|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|woff2?|txt|xml)$).*)', '/media/:path*', '/robots.txt', '/sitemap.xml'],
};

