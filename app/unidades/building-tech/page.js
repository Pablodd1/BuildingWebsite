import BuildingTechClient from '../../../components/bi/BuildingTechClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-tech/',
    title_es: 'Building IA | IA que vende mientras duermes',
    title_en: 'Building IA | AI that sells while you sleep',
    description_es:
      'Asistentes inteligentes, aplicaciones y software a la medida para empresas de retail, comercio y venta mayorista. Primero los construimos y probamos en nuestro propio negocio.',
    description_en:
      'Smart assistants, apps and custom software for retail, commercial and wholesale businesses. Built and proven in our own business first.',
    image: '/raster/blog/inteligencia-artificial-construccion-remodelacion-portada-unitec.webp',
  });
}

export default function BuildingTechPage() {
  return <BuildingTechClient />;
}
