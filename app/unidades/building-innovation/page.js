import BuildingInnovationClient from '../../../components/bi/BuildingInnovationClient';
import { buildPageMetadata } from '../../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/building-innovation/',
    title_es: 'El look de lujo, sin el precio del lujo | Materiales PVC, WPC y SPC',
    title_en: 'The luxury look, without the luxury price tag | PVC, WPC & SPC Materials',
    description_es:
      'Acabados tipo mármol, madera y piedra en PVC, WPC y SPC que se instalan en horas, no necesitan mantenimiento y duran de 15 a 25 años.',
    description_en:
      'Marble, wood and stone finishes in PVC, WPC and SPC that install in hours, need zero maintenance and last 15 to 25 years.',
  });
}

export default function BuildingInnovationPage() {
  return <BuildingInnovationClient />;
}
