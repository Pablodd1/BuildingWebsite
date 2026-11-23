import products from '../static_data/products_full.json';
import blogs from '../static_data/blogs_es.json';
import { siteSettings } from '../utils/siteSettings';

export default function sitemap() {
  const baseUrl = siteSettings.domain;
  const now = new Date();

  const corePaths = [
    { path: '/', freq: 'weekly', priority: 1.0 },
    { path: '/unidades/', freq: 'monthly', priority: 0.9 },
    { path: '/unidades/building-innovation/', freq: 'weekly', priority: 0.95 },
    { path: '/unidades/building-tech/', freq: 'weekly', priority: 0.95 },
    { path: '/catalogo/', freq: 'weekly', priority: 0.95 },
    { path: '/blog/', freq: 'weekly', priority: 0.85 },
    { path: '/contacto/', freq: 'monthly', priority: 0.85 },
    { path: '/policies/', freq: 'yearly', priority: 0.3 },
    { path: '/terms/', freq: 'yearly', priority: 0.3 },
  ];

  const staticRoutes = corePaths.flatMap(({ path, freq, priority }) => [
    { url: `${baseUrl}${path}`, lastModified: now, changeFrequency: freq, priority },
    { url: `${baseUrl}/es${path}`, lastModified: now, changeFrequency: freq, priority },
    { url: `${baseUrl}/en${path}`, lastModified: now, changeFrequency: freq, priority },
  ]);

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/catalogo/${product.id}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const blogRoutes = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}/`,
    lastModified: new Date(blog.date || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...productRoutes];
}
