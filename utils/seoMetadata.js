import { headers, cookies } from 'next/headers';
import { siteSettings } from './siteSettings';
import seoOverrides from '../static_data/seo_overrides.json';

const BASE_URL = siteSettings.domain || 'https://www.building-innovation.us';
const BRAND = siteSettings.brand_name || 'Building Innovation';

export async function getRequestLocale() {
  try {
    const h = await headers();
    const hdrLoc = h.get('x-locale');
    if (hdrLoc === 'en' || hdrLoc === 'es') return hdrLoc;
    const c = await cookies();
    const cookieLoc = c.get('NEXT_LOCALE')?.value;
    if (cookieLoc === 'en' || cookieLoc === 'es') return cookieLoc;
  } catch {
    // Static generation fallback
  }
  return 'es';
}

export async function buildPageMetadata({
  path = '/',
  title_es,
  title_en,
  description_es,
  description_en,
  image = '/raster/interior.webp',
  type = 'website',
  noindex = false,
}) {
  const locale = await getRequestLocale();
  const isEn = locale === 'en';

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const normalizedPath = cleanPath === '/' ? '/' : `${cleanPath.replace(/\/+$/, '')}/`;
  const override = seoOverrides?.[normalizedPath] || seoOverrides?.[cleanPath] || {};

  const rawTitle = isEn
    ? override.title_en || title_en || title_es
    : override.title_es || title_es || title_en;

  const pageTitle = String(rawTitle || '')
    .replace(/\s*\|\s*Building\s*Innovation\s*$/i, '')
    .replace(/^Building\s*Innovation\s*\|\s*/i, '')
    .trim();

  const description = isEn
    ? override.description_en || description_en || description_es
    : override.description_es || description_es || description_en;

  const esUrl = `${BASE_URL}/es${normalizedPath === '/' ? '/' : normalizedPath}`;
  const enUrl = `${BASE_URL}/en${normalizedPath === '/' ? '/' : normalizedPath}`;
  const canonicalUrl = isEn ? enUrl : `${BASE_URL}${normalizedPath}`;
  const imageUrl = image.startsWith('http') ? image : `${BASE_URL}${image}`;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: esUrl,
        en: enUrl,
        'x-default': esUrl,
      },
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type,
      locale: isEn ? 'en_US' : 'es_ES',
      url: canonicalUrl,
      siteName: BRAND,
      title: `${pageTitle} | ${BRAND}`,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${pageTitle} | ${BRAND}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | ${BRAND}`,
      description,
      images: [imageUrl],
    },
  };
}
