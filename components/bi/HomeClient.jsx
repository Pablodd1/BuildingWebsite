'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import AmericasMap from './AmericasMap';
import {
  IconArchitecturalSlab,
  IconBuildingAINeural,
  IconContainerFrame,
  IconOriginAuditSeal,
  IconZeroMaintDiamond,
  WHY_US_ICONS,
} from './BrandIcons';

function AnimatedCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const current = Math.max(1, Math.round(progress * value));
            setDisplay(current);
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function HomeClient({ blogs = [] }) {
  const { bi, isEs } = useLanguage();
  const h = bi.home;
  const recentBlogs = blogs.slice(0, 3);
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);
  const apps = siteSettings.apps || {};

  return (
    <main className="w-full">
      {/* 1. Banner Principal (Architectural Hero Reel + Video Slot) */}
      <section className="relative min-h-[640px] lg:min-h-[690px] flex items-center text-white overflow-hidden bg-[#142d3d] border-b border-[#d68a50]/30">
        {siteSettings.videos?.home_hero ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            poster="/raster/bi/bi-home-hero-showcase.webp"
            className="absolute inset-0 w-full h-full object-cover scale-[1.01]"
          >
            <source src={siteSettings.videos.home_hero} type="video/mp4" />
          </video>
        ) : (
          <Image
            src="/raster/bi/bi-home-hero-showcase.webp"
            alt="Building Innovation — Architectural Finishes & Building IA"
            fill
            priority
            sizes="100vw"
            className="object-cover animate-bi-kenburns"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(102deg, rgba(16,31,41,0.92) 0%, rgba(20,45,61,0.74) 54%, rgba(16,31,41,0.34) 100%)',
          }}
        />
        <div className="absolute inset-0 bi-arch-grid opacity-40 pointer-events-none" />

        <div className="bi-wrap relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bi-glass-pill text-[11px] uppercase tracking-[0.2em] font-bold text-[#e7a570] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50]" />
              {h.hero.eyebrow}
            </span>
            <h1 className="font-heading font-extrabold text-[42px] sm:text-[56px] lg:text-[70px] leading-[1.02] text-white tracking-[-0.035em]">
              {h.hero.title}
            </h1>
            <p className="text-[#e3e8eb] text-lg sm:text-xl leading-relaxed mt-6 max-w-2xl">
              {h.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link
                href="/unidades"
                className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb] shadow-lg"
              >
                <span>{h.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={advisorWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{h.hero.ctaSecondary}</span>
              </a>
              <a
                href={apps.web_app_url || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bi-glass-pill text-white hover:bg-white/20"
              >
                <Globe className="w-4 h-4 text-[#e7a570]" />
                <span>buildingapp.us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2.5 absolute right-6 bottom-8 bg-[#101f29]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-full text-xs font-semibold text-[#e3e8eb]">
            <span className="w-2 h-2 rounded-full bg-[#d68a50]" />
            <span>{h.hero.badge}</span>
          </div>
        </div>
      </section>

      {/* 2. Quiénes Somos + 3. Cifras */}
      <section className="py-22 bg-white">
        <div className="bi-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="bi-eyebrow">{h.about.eyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#17242e]">
                {h.about.title}
              </h2>
              <p className="text-[#66737c] text-base leading-relaxed">{h.about.p1}</p>
              <p className="text-[#66737c] text-base leading-relaxed">{h.about.p2}</p>
              <p className="text-[#17242e] font-semibold text-base leading-relaxed border-l-2 border-[#d68a50] pl-4">
                {h.about.p3}
              </p>
              <div className="pt-2">
                <Link
                  href="/unidades"
                  className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white"
                >
                  <span>{h.about.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Dual unique editorial visuals: Marble Foyer + AI Studio Overhead */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative h-76 sm:h-84 rounded-[24px] overflow-hidden border border-[#e5e7e5] shadow-[0_22px_55px_rgba(16,36,50,0.14)] group">
                <Image
                  src="/raster/bi/bi-marble-feature-wall.webp"
                  alt="Building Innovation — Architectural Finishes"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101f29]/92 via-[#101f29]/45 to-transparent p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50]" />
                    Building Innovation
                  </span>
                </div>
              </div>
              <div className="relative h-76 sm:h-84 rounded-[24px] overflow-hidden border border-[#e5e7e5] shadow-[0_22px_55px_rgba(16,36,50,0.14)] mt-7 group">
                <Image
                  src="/raster/bi/bi-home-ai-studio.webp"
                  alt="Building IA — Studio Design & Technology"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101f29]/92 via-[#101f29]/45 to-transparent p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50]" />
                    Building IA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Cifras (Contadores Animados) */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {h.stats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-[22px] bg-[#f4f1eb] border border-[#e5e7e5] hover:border-[#d68a50]/50 transition-colors p-8 text-center relative overflow-hidden"
              >
                <div className="w-10 h-1 bg-[#d68a50] rounded-full mx-auto mb-4" />
                <strong className="font-heading font-extrabold text-4xl sm:text-[46px] text-[#142d3d] block leading-none">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </strong>
                <span className="block text-sm font-semibold text-[#66737c] mt-2.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nuestras Unidades de Negocio (Equilibrio 50/50 con imágenes distintas) */}
      <section className="py-22 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <div className="mb-10">
            <p className="bi-eyebrow">{h.units.eyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2">
              {h.units.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Card Building Innovation */}
            <article className="bi-card p-6 sm:p-8 flex flex-col justify-between group">
              <div>
                <div className="relative h-64 w-full rounded-[18px] overflow-hidden mb-6 bg-[#142d3d]">
                  <Image
                    src="/raster/bi/bi-wpc-fluted-interior.webp"
                    alt={h.units.bi.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-white/95 text-[#142d3d] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {h.units.bi.tag}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#17242e]">
                  {h.units.bi.title}
                </h3>
                <p className="text-[#66737c] text-sm sm:text-base leading-relaxed mt-3">
                  {h.units.bi.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/unidades/building-innovation"
                  className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white"
                >
                  <span>{h.units.bi.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/catalogo"
                  className="bi-pill-btn border border-[#142d3d]/20 text-[#142d3d] hover:bg-[#f4f1eb]"
                >
                  <span>{h.units.bi.secondary}</span>
                </Link>
              </div>
            </article>

            {/* Card Building IA */}
            <article className="bi-card p-6 sm:p-8 flex flex-col justify-between group">
              <div>
                <div className="relative h-64 w-full rounded-[18px] overflow-hidden mb-6 bg-[#142d3d]">
                  <Image
                    src="/raster/bi/bi-home-ai-device.webp"
                    alt={h.units.tech.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#142d3d]/90 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {h.units.tech.tag}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#17242e]">
                  {h.units.tech.title}
                </h3>
                <p className="text-[#66737c] text-sm sm:text-base leading-relaxed mt-3">
                  {h.units.tech.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/unidades/building-ia"
                  className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white"
                >
                  <span>{h.units.tech.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={apps.web_app_url || 'https://buildingapp.us/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bi-pill-btn border border-[#142d3d]/20 text-[#142d3d] hover:bg-[#f4f1eb]"
                >
                  <Globe className="w-4 h-4 text-[#d68a50]" />
                  <span>{h.units.tech.secondary}</span>
                </a>
              </div>
            </article>
          </div>

          {/* Apple App Store + Web App Quick Strip */}
          <div className="mt-8 rounded-[22px] bg-[#142d3d] text-white p-6 sm:p-7 bi-arch-grid flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d68a50]/20 border border-[#d68a50]/40 text-[#e7a570] flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7a570]">
                  Building App
                </p>
                <p className="font-heading font-bold text-lg text-white">
                  {isEs
                    ? 'Visualiza acabados reales en tu espacio antes de comprar'
                    : 'Preview real architectural finishes in your space before you buy'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={apps.web_app_url || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white text-xs"
              >
                <Globe className="w-4 h-4" />
                <span>buildingapp.us</span>
              </a>
              <a
                href={apps.apple_app_store_url || 'https://apps.apple.com/us/app/building-innovation-ai/id6814202053'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb] text-xs"
              >
                <Smartphone className="w-4 h-4" />
                <span>Apple App Store</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Principales Logros (Timeline) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{h.milestones.eyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {h.milestones.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {h.milestones.items.map((item, idx) => (
              <div
                key={idx}
                className="bi-card p-7 border-t-4 border-t-[#d68a50]"
              >
                <span className="font-heading font-extrabold text-3xl text-[#d68a50] block">
                  {item.year}
                </span>
                <p className="text-base text-[#17242e] font-medium leading-relaxed mt-3">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Presencia Geográfica (3D Interactive Americas Globe) */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <div className="max-w-4xl mb-10">
            <p className="bi-eyebrow">{h.presence.eyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2">
              {h.presence.title}
            </h2>
            <p className="text-[#17242e] font-semibold mt-4 text-base leading-relaxed">
              {h.presence.countriesLine}
            </p>
            <p className="text-[#245b77] font-bold mt-2 text-sm sm:text-base">
              {h.presence.hubsLine}
            </p>
          </div>
          <AmericasMap />
        </div>
      </section>

      {/* 7. Por Qué Elegirnos (6 Custom Architectural Drafting Emblems) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{h.whyUs.eyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {h.whyUs.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {h.whyUs.items.map((item, idx) => {
              const Emblem = WHY_US_ICONS[idx % WHY_US_ICONS.length];
              return (
                <div
                  key={idx}
                  className="bi-card group p-7 hover:border-[#d68a50]/60 transition-colors"
                >
                  <div className="mb-5">
                    <IconContainerFrame index={idx}>
                      <Emblem />
                    </IconContainerFrame>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#17242e]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#66737c] leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Clientes y Aliados */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{h.clients.eyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-8">
            {h.clients.title}
          </h2>

          {/* Brand & Ecosystem Strip (100% Building Innovation — custom architectural glyphs) */}
          <div className="overflow-hidden rounded-[20px] bg-white border border-[#e5e7e5] py-6 px-4 mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#66737c] text-center mb-4">
              {h.clients.logosLabel}
            </p>
            <div className="animate-marquee items-center gap-12">
              {[...Array(2)].flatMap((_, dup) => [
                <div key={`bi-${dup}`} className="flex items-center gap-2.5 px-6 opacity-90">
                  <Image src="/logo.png" alt="Building Innovation" width={30} height={30} className="h-7 w-auto" />
                  <span className="font-heading font-extrabold text-base text-[#142d3d] whitespace-nowrap">
                    BUILDING INNOVATION
                  </span>
                </div>,
                <div key={`ai-${dup}`} className="flex items-center gap-2 px-6 opacity-90">
                  <IconBuildingAINeural />
                  <span className="font-heading font-extrabold text-base text-[#245b77] whitespace-nowrap">
                    BUILDING IA
                  </span>
                </div>,
                <div key={`app-${dup}`} className="flex items-center gap-2 px-6 opacity-90">
                  <IconArchitecturalSlab />
                  <span className="font-heading font-extrabold text-sm text-[#142d3d] whitespace-nowrap">
                    BUILDINGAPP.US
                  </span>
                </div>,
                <div key={`iso-${dup}`} className="flex items-center gap-2 px-6 opacity-80">
                  <IconOriginAuditSeal />
                  <span className="font-heading font-bold text-sm text-[#17242e] whitespace-nowrap">
                    {h.clients.isoBadge}
                  </span>
                </div>,
              ])}
            </div>
          </div>

          <p className="text-[#17242e] text-base sm:text-lg leading-relaxed max-w-4xl mb-7">
            {h.clients.narrative}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {h.clients.profiles.map((profile, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#e5e7e5] px-5 py-4 flex items-center gap-3 font-semibold text-sm text-[#17242e]"
              >
                <span className="w-7 h-7 rounded-lg bg-[#faf8f4] border border-[#142d3d]/10 flex items-center justify-center shrink-0">
                  <IconZeroMaintDiamond />
                </span>
                <span>{profile}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Últimas Noticias (3 artículos) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="bi-eyebrow">{h.news.eyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2">
                {h.news.title}
              </h2>
            </div>
            <Link
              href="/blog"
              className="bi-pill-btn border border-[#142d3d]/20 text-[#142d3d] hover:bg-[#f4f1eb]"
            >
              <span>{h.news.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentBlogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bi-card overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform"
              >
                <div className="relative h-52 w-full bg-[#142d3d]">
                  <Image
                    src={post.image}
                    alt={isEs ? post.title : post.title_en || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-[#d68a50]">
                      {isEs ? post.category : post.category_en || post.category}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-[#17242e] mt-2 line-clamp-2 group-hover:text-[#245b77]">
                      {isEs ? post.title : post.title_en || post.title}
                    </h3>
                    <p className="text-sm text-[#66737c] mt-2 line-clamp-2">
                      {isEs ? post.excerpt : post.excerpt_en || post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142d3d] mt-4">
                    <span>{h.news.readMore}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Cierre de Contacto */}
      <section className="py-16 bg-[#142d3d] text-white bi-arch-grid">
        <div className="bi-wrap">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                {h.closing.title}
              </h2>
              <p className="text-[#d4dce1] mt-3 text-base sm:text-lg">
                {h.closing.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={advisorWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{h.closing.whatsapp}</span>
              </a>
              <a
                href={siteSettings.primary_phone_href}
                className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb]"
              >
                <Phone className="w-4 h-4" />
                <span>{h.closing.call}</span>
              </a>
              <a
                href={`mailto:${siteSettings.public_email}`}
                className="bi-pill-btn bg-white/15 hover:bg-white/25 text-white border border-white/20"
              >
                <Mail className="w-4 h-4" />
                <span>{h.closing.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
