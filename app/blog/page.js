import { getBlogs } from '../../utils/blogService';
import { buildPageMetadata } from '../../utils/seoMetadata';
import BlogListClient from '../../components/bi/BlogListClient';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/blog/',
    title_es: 'Blog | Tendencias, Productos y Building Tech',
    title_en: 'Blog | Design Trends, Product Guides & Building Tech',
    description_es:
      'Noticias, avances de Building Tech (IA), tendencias de diseño interior, guías de PVC/WPC/SPC y proyectos de Building Innovation.',
    description_en:
      'News, Building Tech AI updates, architectural design trends, PVC/WPC/SPC guides, and project insights from Building Innovation.',
  });
}

export default function BlogPage() {
  const blogs = getBlogs('es');
  return <BlogListClient blogs={blogs} />;
}
