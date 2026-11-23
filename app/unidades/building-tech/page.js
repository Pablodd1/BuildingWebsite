import BuildingTechClient from '../../../components/bi/BuildingTechClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-tech/',
    title_es: 'Building Tech | Asistentes con IA, Apps y Software a la Medida',
    title_en: 'Building Tech | AI Assistants, Visualizer Apps & Custom Software',
    description_es:
      'Tecnología con inteligencia artificial probada en un negocio real: asistente virtual 24/7, Building IA App y desarrollos a la medida para retail y mayoristas.',
    description_en:
      'Field-tested AI technology for retail and wholesale businesses: 24/7 AI virtual assistant, Building IA App room visualizer, and custom software.',
    image: '/raster/blog/inteligencia-artificial-construccion-remodelacion-portada-unitec.webp',
  });
}

export default function BuildingTechPage() {
  return <BuildingTechClient />;
}
