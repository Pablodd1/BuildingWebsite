import { notFound } from 'next/navigation';
import {
  getAllCatalogProducts,
  getCatalogProductById,
  getRelatedCatalogProducts,
} from '../../../utils/catalogHelpers';
import { siteSettings } from '../../../utils/siteSettings';
import { buildPageMetadata } from '../../../utils/seoMetadata';
import ProductDetailClient from '../../../components/bi/ProductDetailClient';

export async function generateStaticParams() {
  return getAllCatalogProducts().map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getCatalogProductById(id);
  if (!product) {
    return { title: 'Producto no encontrado' };
  }

  return buildPageMetadata({
    path: `/catalogo/${product.id}/`,
    title_es: `${product.name} | Catálogo`,
    title_en: `${product.name} | Catalog`,
    description_es: product.description.slice(0, 155),
    description_en: `${product.name} — ${product.scope} ${product.subcategory}. Metric & imperial specs and downloadable technical sheet.`,
    image: product.image,
  });
}

export default async function CatalogProductPage({ params }) {
  const { id } = await params;
  const product = getCatalogProductById(id);

  if (!product) {
    notFound();
  }

  const related = getRelatedCatalogProducts(product, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.id,
    category: `${product.scope} / ${product.subcategory}`,
    description: product.description,
    image: `${siteSettings.domain}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: siteSettings.brand_name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
