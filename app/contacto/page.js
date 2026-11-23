import ContactClient from '../../components/bi/ContactClient';
import { biDictionary } from '../../utils/i18n/biDictionary';
import { buildPageMetadata } from '../../utils/seoMetadata';

export async function generateMetadata() {
  return buildPageMetadata({
    path: '/contacto/',
    title_es: 'Contacto | Habla con un Asesor',
    title_en: 'Contact | Talk to an Advisor',
    description_es:
      'Contacta a Building Innovation por WhatsApp, llamada o formulario. Equipo comercial, showroom en Doral (Miami), preguntas frecuentes y redes oficiales.',
    description_en:
      'Contact Building Innovation via WhatsApp, phone, or inquiry form. Commercial sales team, Doral (Miami) showroom, FAQs, and official social profiles.',
  });
}

export default function ContactoPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: biDictionary.es.contactPage.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContactClient />
    </>
  );
}
