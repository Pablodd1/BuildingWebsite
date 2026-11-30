import { notFound } from 'next/navigation';
import { getAllBlogSlugs, getBlogBySlug } from '../../../utils/blogService';
import { getAllCatalogProducts, LEGACY_LINE_ALIASES } from '../../../utils/catalogHelpers';
import { siteSettings } from '../../../utils/siteSettings';
import { buildPageMetadata } from '../../../utils/seoMetadata';
import BlogPostClient from '../../../components/bi/BlogPostClient';

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug, 'es');
  if (!blog) return { title: 'Artículo no encontrado' };

  return buildPageMetadata({
    path: `/blog/${blog.slug}/`,
    title_es: `${blog.title} | Blog`,
    title_en: `${blog.title_en || blog.title} | Blog`,
    description_es: blog.excerpt.slice(0, 155),
    description_en: (blog.excerpt_en || blog.excerpt).slice(0, 155),
    image: blog.image,
    type: 'article',
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug, 'es');

  if (!blog) {
    notFound();
  }

  const allProducts = getAllCatalogProducts();
  const targetLine = blog.relatedLine
    ? LEGACY_LINE_ALIASES[blog.relatedLine] || blog.relatedLine
    : null;
  const relatedProducts = allProducts
    .filter((p) => (targetLine ? p.lineSlug === targetLine : true))
    .slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    image: `${siteSettings.domain}${blog.image}`,
    datePublished: blog.date,
    author: {
      '@type': 'Organization',
      name: blog.author || siteSettings.brand_name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteSettings.brand_name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteSettings.domain}/logo.png`,
      },
    },
  };

  const faqSchema =
    Array.isArray(blog.faqs) && blog.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: blog.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <BlogPostClient blog={blog} relatedProducts={relatedProducts} />
    </>
  );
}
