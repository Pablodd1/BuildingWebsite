import { Suspense } from 'react';
import { getAllCatalogProducts, getCatalogCountsByLine } from '../../utils/catalogHelpers';
import { buildPageMetadata } from '../../utils/seoMetadata';
import CatalogClient from '../../components/bi/CatalogClient';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/catalogo/',
    title_es: 'Catálogo de Productos | PVC, WPC y SPC',
    title_en: 'Product Catalog | Architectural PVC, WPC & SPC',
    description_es:
      'Explora más de 500 referencias en láminas mármol PVC, paneles WPC, pisos SPC, decks y cubiertas UPVC. Descarga fichas técnicas y cotiza directo con asesor.',
    description_en:
      'Browse 500+ architectural SKUs across PVC marble sheets, WPC panels, SPC flooring, decking, and UPVC roofing with metric and imperial specs.',
  });
}

export default function CatalogPage() {
  const products = getAllCatalogProducts();
  const lineCounts = getCatalogCountsByLine();

  return (
    <Suspense
      fallback={
        <div className="bi-wrap py-24 text-center text-sm text-[#66737c]">
          Cargando catálogo de Building Innovation...
        </div>
      }
    >
      <CatalogClient products={products} lineCounts={lineCounts} />
    </Suspense>
  );
}
