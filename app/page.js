import { getBlogs } from '../utils/blogService';
import { buildPageMetadata } from '../utils/seoMetadata';
import HomeClient from '../components/bi/HomeClient';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/',
    title_es: 'Diseñamos el futuro de la construcción | Materiales y Tecnología IA',
    title_en: 'We design the future of building | Materials & AI Technology',
    description_es:
      'Materiales de construcción de alta calidad y tecnología con IA, bajo una misma marca americana. Pioneros en Norteamérica, desde Miami para 10 países de las Américas.',
    description_en:
      'High-quality building materials and AI-powered technology, under one American brand. Pioneers in North America, from Miami to 10 countries across the Americas.',
  });
}

export default function HomePage() {
  const blogs = getBlogs('es');
  return <HomeClient blogs={blogs} />;
}
