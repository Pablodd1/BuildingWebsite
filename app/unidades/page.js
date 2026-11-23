import UnitsClient from '../../components/bi/UnitsClient';
import { buildPageMetadata } from '../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/unidades/',
    title_es: 'Unidades Estratégicas de Negocio',
    title_en: 'Strategic Business Units',
    description_es:
      'Conoce las dos unidades estratégicas de Building Innovation: materiales arquitectónicos (PVC, WPC, SPC) y Building Tech (asistentes IA, apps y software).',
    description_en:
      'Explore Building Innovation’s two strategic units: architectural building materials (PVC, WPC, SPC) and Building Tech (AI assistants, apps, and custom software).',
  });
}

export default function UnitsPage() {
  return <UnitsClient />;
}
