import UnitsClient from '../../components/bi/UnitsClient';
import { buildPageMetadata } from '../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/',
    title_es: 'Unidades Estratégicas de Negocio',
    title_en: 'Strategic Business Units',
    description_es:
      'Conoce las dos unidades estratégicas de Building Innovation: materiales arquitectónicos (PVC, WPC, SPC) y Building IA (asistentes IA, Building App y software a la medida).',
    description_en:
      'Explore Building Innovation’s two strategic units: architectural building materials (PVC, WPC, SPC) and Building IA (AI assistants, Building App, and custom software).',
  });
}

export default function UnitsPage() {
  return <UnitsClient />;
}
