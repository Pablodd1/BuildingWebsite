import BuildingInnovationClient from '../../../components/bi/BuildingInnovationClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-innovation/',
    title_es: 'Materiales Constructivos PVC, WPC y SPC',
    title_en: 'Architectural PVC, WPC & SPC Building Materials',
    description_es:
      'Más de 500 referencias en 14 colecciones de láminas mármol PVC, paneles WPC, pisos SPC, decks y cubiertas UPVC. Compra por contenedor FOB/CIF.',
    description_en:
      '500+ SKUs across 14 collections of PVC marble sheets, WPC wall panels, SPC flooring, decking, and UPVC roofing. Direct FOB/CIF container supply.',
  });
}

export default function BuildingInnovationPage() {
  return <BuildingInnovationClient />;
}
