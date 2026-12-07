import { NextResponse } from 'next/server';

const EN_SLUG_REWRITES = {
  '/business-units': '/unidades',
  '/business-units/building-innovation': '/unidades/building-innovation',
  '/business-units/building-tech': '/unidades/building-tech',
  '/business-units/building-ai': '/unidades/building-tech',
  '/business-units/building-ia': '/unidades/building-tech',
  '/unidades/building-ai': '/unidades/building-tech',
  '/unidades/building-ia': '/unidades/building-tech',
  '/catalog': '/catalogo',
  '/contact': '/contacto',
  '/privacy': '/policies',
};

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/raster') ||
    pathname.startsWith('/favicons') ||
    pathname.startsWith('/assets') ||
    pathname.startsWith('/fichas') ||
    pathname.startsWith('/catalogs') ||
    pathname.startsWith('/videos') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  let locale = null;
  let strippedPath = pathname;

  if (pathname === '/es' || pathname.startsWith('/es/')) {
    locale = 'es';
    strippedPath = pathname.slice(3) || '/';
  } else if (pathname === '/en' || pathname.startsWith('/en/')) {
    locale = 'en';
    strippedPath = pathname.slice(3) || '/';
  }

  if (locale) {
    const cleanStripped =
      strippedPath.length > 1 && strippedPath.endsWith('/')
        ? strippedPath.slice(0, -1)
        : strippedPath;

    let internalPath = cleanStripped;
    if (EN_SLUG_REWRITES[cleanStripped]) {
      internalPath = EN_SLUG_REWRITES[cleanStripped];
    } else if (cleanStripped.startsWith('/catalog/')) {
      internalPath = cleanStripped.replace(/^\/catalog\//, '/catalogo/');
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = internalPath;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', locale);

    return NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
  }

  // Unprefixed clean aliases always resolve in English ('en' default)
  const cleanPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (EN_SLUG_REWRITES[cleanPath]) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = EN_SLUG_REWRITES[cleanPath];
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', 'en');
    return NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-locale', 'en');
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
