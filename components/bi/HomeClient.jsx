'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Globe,
  Mail,
  Pause,
  Phone,
  Play,
  Smartphone,
} from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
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

const HERO_SLIDES = [
  {
    src: '/raster/bi/bi-hero-slide-1-showroom.webp',
    altEs: 'Showroom arquitectónico Building Innovation frente al mar con acabados en mármol y WPC',
    altEn: 'Building Innovation waterfront architectural showroom with marble and WPC finishes',
    position: 'object-center',
  },
  {
    src: '/raster/bi/bi-hero-slide-2-office.webp',
    altEs: 'Innovación arquitectónica en oficinas corporativas con soluciones Building Innovation',
    altEn: 'Architectural innovation in modern corporate offices by Building Innovation',
    position: 'object-center',
  },
  {
    src: '/raster/bi/bi-hero-slide-3-samples.webp',
    altEs: 'Consulta de diseño con muestras reales de láminas de mármol, pisos SPC y paneles WPC',
    altEn: 'Design consultation with architectural marble sheet, SPC flooring, and WPC panel samples',
    position: 'object-center',
  },
  {
    src: '/raster/bi/bi-hero-slide-4-terrace.webp',
    altEs: 'Terraza moderna frente al agua con decks y revestimientos exteriores WPC',
    altEn: 'Modern waterfront terrace featuring exterior WPC decking and architectural cladding',
    position: 'object-center',
  },
  {
    src: '/raster/bi/bi-hero-slide-5-logistics.webp',
    altEs: 'Centro logístico e instalación industrial Building Innovation para distribución en las Américas',
    altEn: 'Building Innovation industrial warehouse and logistics hub serving the Americas',
    position: 'object-center',
  },
];

export default function HomeClient({ blogs = [] }) {
  const { bi, isEs } = useLanguage();
  const h = bi.home;
  const recentBlogs = blogs.slice(0, 3);
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);
  const apps = siteSettings.apps || {};

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    if (isPaused || isHovered) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, isHovered]);

  const goPrevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <main className="w-full">
      {/* 1. Banner Principal — Carrusel de 5 imágenes con fundido cruzado 1000ms */}
      <section
        aria-roledescription="carousel"
        aria-label={isEs ? 'Carrusel principal Building Innovation' : 'Building Innovation main showcase carousel'}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative min-h-[600px] lg:min-h-[680px] flex items-center text-white overflow-hidden bg-[#0B1625] border-b border-[#2563EB]/25"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isCurrent ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <Image
                src={slide.src}
                alt={isEs ? slide.altEs : slide.altEn}
                fill
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                className={`object-cover ${slide.position}`}
              />
            </div>
          );
        })}

        {/* Lighter directional gradient preserving bright architectural detail and text contrast */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(96deg, rgba(11,22,37,0.84) 0%, rgba(16,42,67,0.54) 48%, rgba(11,22,37,0.18) 100%)',
          }}
        />
        <div className="absolute inset-0 z-[2] bi-arch-grid opacity-30 pointer-events-none" />

        <div className="bi-wrap relative z-10 py-20 pb-24 lg:pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bi-glass-pill text-[11px] uppercase tracking-[0.18em] font-bold text-[#38BDF8] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              {h.hero.eyebrow}
            </span>
            <h1 className="font-heading font-extrabold text-[38px] sm:text-[54px] lg:text-[66px] leading-[1.04] text-white tracking-[-0.03em] drop-shadow-[0_2px_18px_rgba(11,22,37,0.45)]">
              {h.hero.title}
            </h1>
            <p className="text-[#E2E8F0] text-base sm:text-xl leading-relaxed mt-5 max-w-2xl drop-shadow-[0_1px_10px_rgba(11,22,37,0.45)]">
              {h.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/unidades"
                className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9] shadow-lg"
              >
                <span>{h.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={advisorWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{h.hero.ctaSecondary}</span>
              </a>
              <a
                href={apps.web_app_url || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bi-glass-pill text-white hover:bg-white/20"
              >
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                <span>buildingapp.us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Carousel Controls: Dots + Prev/Next + Pause/Play */}
          <div className="mt-10 lg:mt-0 lg:absolute lg:right-6 lg:bottom-7 flex items-center gap-3 bg-[#0B1625]/75 backdrop-blur-md border border-white/15 px-3.5 py-2 rounded-full w-fit">
            <div className="flex items-center gap-1.5" role="tablist" aria-label={isEs ? 'Diapositivas' : 'Slides'}>
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={isEs ? `Ir a imagen ${idx + 1}` : `Go to slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide ? 'w-6 bg-[#38BDF8]' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
            <span className="w-px h-4 bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrevSlide}
                aria-label={isEs ? 'Imagen anterior' : 'Previous slide'}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNextSlide}
                aria-label={isEs ? 'Siguiente imagen' : 'Next slide'}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={
                  isPaused
                    ? isEs
                      ? 'Reanudar carrusel'
                      : 'Resume carousel'
                    : isEs
                    ? 'Pausar carrusel'
                    : 'Pause carousel'
                }
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quiénes Somos + 3. Cifras */}
      <section className="py-22 bg-white">
        <div className="bi-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="bi-eyebrow">{h.about.eyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#102A43]">
                {h.about.title}
              </h2>
              <p className="text-[#475569] text-base leading-relaxed">{h.about.p1}</p>
              <p className="text-[#475569] text-base leading-relaxed">{h.about.p2}</p>
              <p className="text-[#102A43] font-semibold text-base leading-relaxed border-l-2 border-[#2563EB] pl-4">
                {h.about.p3}
              </p>
              <div className="pt-2">
                <Link
                  href="/unidades"
                  className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
                >
                  <span>{h.about.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Dual editorial visuals: Quiénes somos */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative h-76 sm:h-84 rounded-[22px] overflow-hidden border border-[#E2E8F0] shadow-[0_18px_45px_rgba(16,42,67,0.12)] group">
                <Image
                  src="/raster/bi/bi-about-materials.webp"
                  alt={
                    isEs
                      ? 'Building Innovation — Galería contemporánea de mármol y paneles de madera'
                      : 'Building Innovation — Contemporary marble and wood architectural gallery'
                  }
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1625]/90 via-[#0B1625]/40 to-transparent p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    Building Innovation
                  </span>
                </div>
              </div>
              <div className="relative h-76 sm:h-84 rounded-[22px] overflow-hidden border border-[#E2E8F0] shadow-[0_18px_45px_rgba(16,42,67,0.12)] mt-7 group">
                <Image
                  src="/raster/bi/bi-about-ia.webp"
                  alt={
                    isEs
                      ? 'Building IA — Oficina inteligente con dashboard digital y cotización'
                      : 'Building IA — Smart corporate studio with digital quoting dashboard'
                  }
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1625]/90 via-[#0B1625]/40 to-transparent p-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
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
                className="rounded-[22px] bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#2563EB]/50 transition-colors p-8 text-center relative overflow-hidden"
              >
                <div className="w-10 h-1 bg-[#2563EB] rounded-full mx-auto mb-4" />
                <strong className="font-heading font-extrabold text-4xl sm:text-[46px] text-[#102A43] block leading-none">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </strong>
                <span className="block text-sm font-semibold text-[#475569] mt-2.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nuestras Unidades de Negocio (Equilibrio 50/50 con imágenes distintas) */}
      <section className="py-22 bg-[#F1F5F9]">
        <div className="bi-wrap">
          <div className="mb-10">
            <p className="bi-eyebrow">{h.units.eyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2">
              {h.units.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Card Building Innovation */}
            <article className="bi-card p-6 sm:p-8 flex flex-col justify-between group">
              <div>
                <div className="relative h-64 w-full rounded-[18px] overflow-hidden mb-6 bg-[#102A43]">
                  <Image
                    src="/raster/bi/bi-grow-materials.webp"
                    alt={
                      isEs
                        ? 'Building Innovation — Sala moderna con paneles de listones WPC'
                        : 'Building Innovation — Modern living space with fluted WPC wood panels'
                    }
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-white/95 text-[#102A43] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {h.units.bi.tag}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43]">
                  {h.units.bi.title}
                </h3>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed mt-3">
                  {h.units.bi.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/unidades/building-innovation"
                  className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
                >
                  <span>{h.units.bi.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/catalogo"
                  className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
                >
                  <span>{h.units.bi.secondary}</span>
                </Link>
              </div>
            </article>

            {/* Card Building IA */}
            <article className="bi-card p-6 sm:p-8 flex flex-col justify-between group">
              <div>
                <div className="relative h-64 w-full rounded-[18px] overflow-hidden mb-6 bg-[#102A43]">
                  <Image
                    src="/raster/bi/bi-grow-ia.webp"
                    alt={
                      isEs
                        ? 'Building IA — Reunión de innovación tecnológica y estrategia digital'
                        : 'Building IA — Innovation strategy and digital technology workspace'
                    }
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#102A43]/90 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {h.units.tech.tag}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43]">
                  {h.units.tech.title}
                </h3>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed mt-3">
                  {h.units.tech.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/unidades/building-ia"
                  className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
                >
                  <span>{h.units.tech.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={apps.web_app_url || 'https://buildingapp.us/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
                >
                  <Globe className="w-4 h-4 text-[#2563EB]" />
                  <span>{h.units.tech.secondary}</span>
                </a>
              </div>
            </article>
          </div>

          {/* Apple App Store + Web App Quick Strip */}
          <div className="mt-8 rounded-[22px] bg-[#102A43] text-white p-6 sm:p-7 bi-arch-grid flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#38BDF8] flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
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
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs"
              >
                <Globe className="w-4 h-4" />
                <span>buildingapp.us</span>
              </a>
              <a
                href={apps.apple_app_store_url || 'https://apps.apple.com/us/app/building-innovation-ai/id6814202053'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9] text-xs"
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
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-10">
            {h.milestones.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {h.milestones.items.map((item, idx) => (
              <div
                key={idx}
                className="bi-card p-7 border-t-4 border-t-[#2563EB]"
              >
                <span className="font-heading font-extrabold text-3xl text-[#2563EB] block">
                  {item.year}
                </span>
                <p className="text-base text-[#102A43] font-medium leading-relaxed mt-3">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Presencia Geográfica (3D Interactive Americas Globe) */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="bi-wrap">
          <div className="max-w-4xl mb-10">
            <p className="bi-eyebrow">{h.presence.eyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2">
              {h.presence.title}
            </h2>
            <p className="text-[#102A43] font-semibold mt-4 text-base leading-relaxed">
              {h.presence.countriesLine}
            </p>
            <p className="text-[#1D4ED8] font-bold mt-2 text-sm sm:text-base">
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
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-10">
            {h.whyUs.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {h.whyUs.items.map((item, idx) => {
              const Emblem = WHY_US_ICONS[idx % WHY_US_ICONS.length];
              return (
                <div
                  key={idx}
                  className="bi-card group p-7 hover:border-[#2563EB]/60 transition-colors"
                >
                  <div className="mb-5">
                    <IconContainerFrame index={idx}>
                      <Emblem />
                    </IconContainerFrame>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#102A43]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Clientes y Aliados */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{h.clients.eyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-8">
            {h.clients.title}
          </h2>

          {/* Brand & Ecosystem Strip (100% Building Innovation — custom architectural glyphs) */}
          <div className="overflow-hidden rounded-[20px] bg-white border border-[#E2E8F0] py-6 px-4 mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#475569] text-center mb-4">
              {h.clients.logosLabel}
            </p>
            <div className="animate-marquee items-center gap-12">
              {[...Array(2)].flatMap((_, dup) => [
                <div key={`bi-${dup}`} className="flex items-center gap-2.5 px-6 opacity-90">
                  <Image src="/logo.png" alt="Building Innovation" width={30} height={30} className="h-7 w-auto" />
                  <span className="font-heading font-extrabold text-base text-[#102A43] whitespace-nowrap">
                    BUILDING INNOVATION
                  </span>
                </div>,
                <div key={`ai-${dup}`} className="flex items-center gap-2 px-6 opacity-90">
                  <IconBuildingAINeural />
                  <span className="font-heading font-extrabold text-base text-[#1D4ED8] whitespace-nowrap">
                    BUILDING IA
                  </span>
                </div>,
                <div key={`app-${dup}`} className="flex items-center gap-2 px-6 opacity-90">
                  <IconArchitecturalSlab />
                  <span className="font-heading font-extrabold text-sm text-[#102A43] whitespace-nowrap">
                    BUILDINGAPP.US
                  </span>
                </div>,
                <div key={`iso-${dup}`} className="flex items-center gap-2 px-6 opacity-80">
                  <IconOriginAuditSeal />
                  <span className="font-heading font-bold text-sm text-[#102A43] whitespace-nowrap">
                    {h.clients.isoBadge}
                  </span>
                </div>,
              ])}
            </div>
          </div>

          <p className="text-[#102A43] text-base sm:text-lg leading-relaxed max-w-4xl mb-7">
            {h.clients.narrative}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {h.clients.profiles.map((profile, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E2E8F0] px-5 py-4 flex items-center gap-3 font-semibold text-sm text-[#102A43]"
              >
                <span className="w-7 h-7 rounded-lg bg-[#F1F5F9] border border-[#102A43]/10 flex items-center justify-center shrink-0">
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
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2">
                {h.news.title}
              </h2>
            </div>
            <Link
              href="/blog"
              className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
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
                <div className="relative h-52 w-full bg-[#102A43]">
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
                    <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-[#2563EB]">
                      {isEs ? post.category : post.category_en || post.category}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-[#102A43] mt-2 line-clamp-2 group-hover:text-[#1D4ED8]">
                      {isEs ? post.title : post.title_en || post.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 line-clamp-2">
                      {isEs ? post.excerpt : post.excerpt_en || post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A43] mt-4">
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
      <section className="py-16 bg-[#102A43] text-white bi-arch-grid">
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
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{h.closing.whatsapp}</span>
              </a>
              <a
                href={siteSettings.primary_phone_href}
                className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9]"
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
