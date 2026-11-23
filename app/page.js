import { getBlogs } from '../utils/blogService';
import { buildPageMetadata } from '../utils/seoMetadata';
import HomeClient from '../components/bi/HomeClient';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/',
    title_es: 'Materiales de Construcción y Tecnología IA',
    title_en: 'Architectural Building Materials & AI Technology',
    description_es:
      'Compañía americana en Doral, Miami, con presencia en 10 países. Materiales arquitectónicos (PVC, WPC, SPC) y soluciones con inteligencia artificial (Building Tech).',
    description_en:
      'American company headquartered in Doral, Miami, serving 10 countries. Architectural PVC, WPC, and SPC materials plus AI commerce technology (Building Tech).',
  });
}

export default function HomePage() {
  const blogs = getBlogs('es');
  return <HomeClient blogs={blogs} />;
}
