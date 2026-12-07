import BuildingTechClient from '../../../components/bi/BuildingTechClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-ia/',
    title_es: 'Building IA | IA que vende mientras duermes',
    title_en: 'Building IA | AI that sells while you sleep',
    description_es:
      'Asistentes inteligentes 24/7, Building App (Web en buildingapp.us y Apple App Store) y software a la medida para empresas de retail, comercio y venta mayorista.',
    description_en:
      '24/7 AI assistants, Building App (Web at buildingapp.us & Apple App Store) and custom software for retail, commercial and wholesale businesses.',
    image: '/raster/bi/bi-ia-hero-studio.webp',
  });
}

export default function BuildingTechPage() {
  return <BuildingTechClient />;
}
