'use client';

import Image from 'next/image';
import {
  ArrowUpRight,
  Bot,
  Globe,
  Mail,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { openBuildingAssistant } from '../ui/VirtualFrontDesk';
import {
  IconArchitecturalSlab,
  IconBuildingAINeural,
  IconContainerFrame,
  IconZeroMaintDiamond,
  TECH_BENEFIT_EMBLEMS,
  TECH_SERVICE_EMBLEMS,
} from './BrandIcons';

export default function BuildingTechClient() {
  const { bi, isEs } = useLanguage();
  const t = bi.techPage;
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);
  const apps = siteSettings.apps || {};

  const demoWaUrl = getWhatsappLink(
    isEs
      ? 'Hola Building IA, quiero agendar una demo gratis de sus herramientas para mi empresa.'
      : 'Hello Building IA, I would like to book a free demo of your tools for my business.'
  );

  const customWaUrl = getWhatsappLink(
    isEs
      ? 'Hola Building IA, quiero contarles mi proyecto de desarrollo a la medida.'
      : 'Hello Building IA, I want to tell you about my custom software project.'
  );

  return (
    <main className="w-full">
      {/* 1. Banner Principal (Building IA Studio Reel + Video Slot) */}
      <section className="relative min-h-[580px] flex items-center text-white bg-[#102A43] overflow-hidden border-b border-[#2563EB]/30">
        {siteSettings.videos?.ia_hero ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            poster="/raster/bi/bi-ia-hero-studio.webp"
            className="absolute inset-0 w-full h-full object-cover scale-[1.01]"
          >
            <source src={siteSettings.videos.ia_hero} type="video/mp4" />
          </video>
        ) : (
          <Image
            src="/raster/bi/bi-ia-hero-studio.webp"
            alt="Building IA — Studio & Visualizer Technology"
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
              'linear-gradient(100deg, rgba(11,22,37,0.94) 0%, rgba(16,42,67,0.76) 56%, rgba(37,99,235,0.42) 100%)',
          }}
        />
        <div className="absolute inset-0 bi-arch-grid opacity-45 pointer-events-none" />

        <div className="bi-wrap relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bi-glass-pill text-[11px] uppercase tracking-[0.2em] font-bold text-[#38BDF8] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              {t.eyebrow}
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[62px] leading-[1.03] text-white">
              {t.heroTitle}
            </h1>
            <p className="text-[#e3e8eb] text-base sm:text-lg leading-relaxed mt-5 max-w-2xl">
              {t.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={demoWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9] shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.heroPrimary}</span>
              </a>
              <button
                type="button"
                onClick={() => openBuildingAssistant(isEs ? 'es' : 'en')}
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer shadow-lg"
              >
                <Bot className="w-4 h-4" />
                <span>{t.heroSecondary}</span>
              </button>
              <a
                href={apps.web_app_url || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bi-glass-pill text-white hover:bg-white/20"
              >
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                <span>{t.heroWebApp}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Qué es Building IA */}
      <section className="py-20 bg-white">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="bi-eyebrow">{t.whatEyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] leading-tight">
              {t.whatTitle}
            </h2>
            <p className="text-[#475569] leading-relaxed">{t.whatP1}</p>
            <p className="text-[#475569] leading-relaxed">{t.whatP2}</p>
            <p className="text-[#102A43] font-medium leading-relaxed border-l-2 border-[#2563EB] pl-4">
              {t.whatP3}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="relative h-[340px] sm:h-[400px] rounded-[22px] overflow-hidden border border-[#E2E8F0] shadow-[0_18px_50px_rgba(16,42,67,0.12)]">
              <Image
                src="/raster/bi/bi-units-card-ia.webp"
                alt={
                  isEs
                    ? 'Espacio tecnológico de Building IA mostrando IAgo y Building App'
                    : 'Building IA corporate workspace featuring IAgo and Building App'
                }
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B1625]/82 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#E2E8F0]">
                {isEs ? 'Vista conceptual · IAgo & Building App' : 'Conceptual preview · IAgo & Building App'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Lo que hacemos (3 Custom Emblems) */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.servicesEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-10">
            {t.servicesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.services.map((srv, idx) => {
              const Emblem = TECH_SERVICE_EMBLEMS[idx % TECH_SERVICE_EMBLEMS.length];
              const pillarTags = isEs
                ? ['IAgo · Asistente 24/7', 'Building App · Web & iOS', 'Software a la medida']
                : ['IAgo · 24/7 Assistant', 'Building App · Web & iOS', 'Custom Software'];
              return (
                <div key={idx} className="bi-card group p-7 hover:border-[#2563EB]/60 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <IconContainerFrame index={idx}>
                        <Emblem />
                      </IconContainerFrame>
                      <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#2563EB] text-[11px] font-bold tracking-wide">
                        {pillarTags[idx] || `0${idx + 1}`}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#102A43]">{srv.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5">{srv.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Producto Estrella #1: Asistente Virtual con IA */}
      <section className="py-20 bg-white">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="bi-eyebrow">{t.botEyebrow}</p>
              <span translate="no" className="notranslate px-2.5 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB] text-[11px] font-extrabold tracking-wide">
                IAgo
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43]">
              {t.botTitle}
            </h2>
            <p className="text-[#475569] leading-relaxed">{t.botDesc}</p>
            <ul className="space-y-2.5">
              {t.botFunctions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#102A43]">
                  <span className="mt-0.5 shrink-0 scale-75">
                    <IconZeroMaintDiamond />
                  </span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openBuildingAssistant(isEs ? 'es' : 'en')}
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>{t.botCta}</span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="bi-card p-6 bg-[#F1F5F9]/70">
              <div className="relative h-64 w-full rounded-[16px] overflow-hidden mb-5">
                <Image
                  src="/raster/bi/bi-about-ia.webp"
                  alt={isEs ? 'IAgo — Asistente virtual con IA de Building Innovation' : 'IAgo — Building Innovation AI Virtual Assistant'}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1625]/80 backdrop-blur-md text-[10px] font-semibold text-[#E2E8F0]">
                  {isEs ? 'Interfaz conceptual · IAgo' : 'Conceptual UI · IAgo'}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] space-y-3.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-bold text-[#1D4ED8]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1FA855] animate-pulse" />
                    <span>{bi.assistant.onlineBadge}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openBuildingAssistant('es')}
                      className="px-2 py-0.5 rounded-full bg-[#F1F5F9] hover:bg-[#102A43] hover:text-white text-[#102A43] text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      Español
                    </button>
                    <button
                      type="button"
                      onClick={() => openBuildingAssistant('en')}
                      className="px-2 py-0.5 rounded-full bg-[#F1F5F9] hover:bg-[#102A43] hover:text-white text-[#102A43] text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      English
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#102A43] bg-[#F1F5F9] rounded-xl px-4 py-3 font-medium">
                  {bi.assistant.openLabel}
                </p>
                <button
                  type="button"
                  onClick={() => openBuildingAssistant(isEs ? 'es' : 'en')}
                  className="w-full bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  <span>{t.botCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Producto Estrella #2: Building App (Web & Apple App Store) */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="relative h-[400px] rounded-[24px] overflow-hidden shadow-[0_18px_50px_rgba(16,42,67,0.12)] border border-[#E2E8F0]">
              <Image
                src="/raster/bi/bi-building-ai-visualizer.webp"
                alt="Building App — buildingapp.us"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Audience card */}
            <div className="bi-card p-6 border-l-4 border-l-[#2563EB]">
              <h3 className="font-heading font-bold text-lg text-[#102A43]">
                {t.appAudienceTitle}
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                {t.appAudienceDesc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <p className="bi-eyebrow">{t.appEyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2">
                {t.appTitle}
              </h2>
              <p className="text-[#475569] leading-relaxed mt-3">{t.appDesc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* What it does */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
                <h3 className="font-heading font-bold text-base text-[#102A43] mb-3">
                  {t.appWhatTitle}
                </h3>
                <ul className="space-y-2.5">
                  {t.appWhatList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#102A43]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How it works */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
                <h3 className="font-heading font-bold text-base text-[#102A43] mb-3">
                  {t.appHowTitle}
                </h3>
                <div className="space-y-2">
                  {t.appSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F1F5F9]/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102A43]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified App Platforms: buildingapp.us + Apple App Store */}
            <div className="rounded-2xl bg-[#102A43] text-white p-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href={apps.web_app_url || 'https://buildingapp.us/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                >
                  <Globe className="w-4 h-4" />
                  <span>{t.webAppBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={apps.apple_app_store_url || 'https://apps.apple.com/us/app/building-innovation-ai/id6814202053'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isEs ? 'Descargar Building App en Apple App Store' : 'Download Building App on the Apple App Store'}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-black hover:bg-[#1a1a1a] text-white border border-white/25 transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 shrink-0">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94.99-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-1 2.96 1.07.08 2.16-.53 2.83-1.34z" />
                  </svg>
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[10px] font-medium text-white/80">
                      {isEs ? 'Descárgalo en el' : 'Download on the'}
                    </span>
                    <span className="text-sm font-heading font-bold tracking-tight text-white">
                      App Store
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Desarrollos a la medida */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="bi-eyebrow">{t.customEyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2">
                {t.customTitle}
              </h2>
              <p className="text-[#475569] mt-3 leading-relaxed">{t.customIntro}</p>
            </div>
            <a
              href={customWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white shrink-0"
            >
              <span>{t.customCta}</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.customSteps.map((st) => (
              <div key={st.step} className="bi-card p-6 border-t-4 border-t-[#1D4ED8]">
                <span className="font-heading font-extrabold text-3xl text-[#2563EB] block">
                  {st.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#102A43] mt-3 leading-snug">
                  {st.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Beneficios (5 Custom Architectural Emblems) + 8. Sectores */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.benefitsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-10">
            {t.benefitsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.benefits.map((ben, idx) => {
              const Emblem = TECH_BENEFIT_EMBLEMS[idx % TECH_BENEFIT_EMBLEMS.length];
              return (
                <div key={idx} className="bi-card group p-6 hover:border-[#2563EB]/60 transition-colors">
                  <div className="mb-4">
                    <IconContainerFrame index={idx}>
                      <Emblem />
                    </IconContainerFrame>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#102A43]">{ben.title}</h3>
                  <p className="text-xs text-[#475569] mt-2 leading-relaxed">{ben.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 8. Sectores */}
          <div className="mt-12 bg-white rounded-[22px] border border-[#E2E8F0] p-7 sm:p-8 space-y-4">
            <div>
              <p className="bi-eyebrow">{t.sectorsEyebrow}</p>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43] mt-1">
                {t.sectorsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {t.sectors.map((sec, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full bg-[#F1F5F9] text-[#102A43] text-sm font-bold"
                >
                  {sec}
                </span>
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#475569] font-medium">
              {t.sectorsNote}
            </p>
          </div>
        </div>
      </section>

      {/* 9. Clientes en producción (100% Building Innovation — custom glyphs) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.clientsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] mt-2 mb-10">
            {t.clientsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.clients.map((cl, idx) => (
              <div key={idx} className="bi-card p-8 space-y-4 border-t-4 border-t-[#2563EB]">
                <div className="flex items-center justify-between gap-3">
                  <IconContainerFrame>
                    {idx === 0 ? <IconArchitecturalSlab /> : <IconBuildingAINeural />}
                  </IconContainerFrame>
                  <span className="px-3 py-1 rounded-full bg-[#F1F5F9] text-[#1D4ED8] text-xs font-bold uppercase tracking-wider">
                    {cl.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-[#102A43]">{cl.name}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{cl.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Cierre */}
      <section className="py-16 bg-[#102A43] bi-arch-grid text-white">
        <div className="bi-wrap flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-extrabold text-3xl text-white">{t.closingTitle}</h2>
            <p className="text-[#d4dce1] mt-2">{t.closingDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={demoWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t.closingPrimary}</span>
            </a>
            <a
              href={advisorWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9]"
            >
              <span>{t.closingWa}</span>
            </a>
            <a
              href={`mailto:${siteSettings.public_email}?subject=${encodeURIComponent(
                '[Web - Building Innovation] Building IA Demo'
              )}`}
              className="bi-pill-btn bg-white/15 hover:bg-white/25 text-white border border-white/20"
            >
              <Mail className="w-4 h-4" />
              <span>{t.closingEmail}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
