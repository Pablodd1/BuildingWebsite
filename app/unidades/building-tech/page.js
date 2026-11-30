import BuildingTechClient from '../../../components/bi/BuildingTechClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-ai/',
    title_es: 'Building AI | IA que vende mientras duermes',
    title_en: 'Building AI | AI that sells while you sleep',
    description_es:
      'Asistentes inteligentes 24/7, Building AI App (Web en buildingapp.us, Apple App Store y Google Play) y software a la medida para empresas de retail, comercio y venta mayorista.',
    description_en:
      '24/7 AI assistants, Building AI App (Web at buildingapp.us, Apple App Store & Google Play) and custom software for retail, commercial and wholesale businesses.',
    image: '/raster/bi/bi-building-ai-visualizer.webp',
  });
}

export default function BuildingTechPage() {
  return <BuildingTechClient />;
}
