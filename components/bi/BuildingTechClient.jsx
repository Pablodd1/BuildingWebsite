'use client';

import Image from 'next/image';
import {
  ArrowUpRight,
  Bot,
  Globe,
  Mail,
  MessageCircle,
  Smartphone,
  Sparkles,
} from 'lucide-react';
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
      <section className="relative min-h-[580px] flex items-center text-white bg-[#142d3d] overflow-hidden border-b border-[#d68a50]/30">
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
              'linear-gradient(100deg, rgba(16,31,41,0.94) 0%, rgba(20,45,61,0.76) 56%, rgba(36,91,119,0.42) 100%)',
          }}
        />
        <div className="absolute inset-0 bi-arch-grid opacity-45 pointer-events-none" />

        <div className="bi-wrap relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bi-glass-pill text-[11px] uppercase tracking-[0.2em] font-bold text-[#e7a570] mb-5">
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
                className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb] shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.heroPrimary}</span>
              </a>
              <button
                type="button"
                onClick={() => openBuildingAssistant(isEs ? 'es' : 'en')}
                className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white cursor-pointer shadow-lg"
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
                <Globe className="w-4 h-4 text-[#e7a570]" />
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
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] leading-tight">
              {t.whatTitle}
            </h2>
            <p className="text-[#66737c] leading-relaxed">{t.whatP1}</p>
            <p className="text-[#66737c] leading-relaxed">{t.whatP2}</p>
            <p className="text-[#17242e] font-medium leading-relaxed border-l-2 border-[#d68a50] pl-4">
              {t.whatP3}
            </p>
          </div>
          <div className="lg:col-span-6 relative h-[360px] sm:h-[440px] rounded-[24px] overflow-hidden shadow-[0_18px_50px_rgba(16,36,50,0.12)]">
            <Image
              src="/raster/bi/bi-units-ai-hero.webp"
              alt={t.whatTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Lo que hacemos (3 Custom Emblems) */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.servicesEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.servicesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.services.map((srv, idx) => {
              const Emblem = TECH_SERVICE_EMBLEMS[idx % TECH_SERVICE_EMBLEMS.length];
              return (
                <div key={idx} className="bi-card group p-7 hover:border-[#d68a50]/60 transition-colors">
                  <div className="mb-5">
                    <IconContainerFrame index={idx}>
                      <Emblem />
                    </IconContainerFrame>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#17242e]">{srv.title}</h3>
                  <p className="text-sm text-[#66737c] leading-relaxed mt-2.5">{srv.desc}</p>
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
            <p className="bi-eyebrow">{t.botEyebrow}</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e]">
              {t.botTitle}
            </h2>
            <p className="text-[#66737c] leading-relaxed">{t.botDesc}</p>
            <ul className="space-y-2.5">
              {t.botFunctions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17242e]">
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
              className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>{t.botCta}</span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="bi-card p-6 bg-[#f4f1eb]/70">
              <div className="relative h-64 w-full rounded-[16px] overflow-hidden mb-5">
                <Image
                  src="/raster/bi/bi-ai-concierge-desk.webp"
                  alt={t.botTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#e5e7e5] space-y-3.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-bold text-[#245b77]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#278d62] animate-pulse" />
                    <span>{bi.assistant.onlineBadge}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openBuildingAssistant('es')}
                      className="px-2 py-0.5 rounded-full bg-[#f4f1eb] hover:bg-[#142d3d] hover:text-white text-[#142d3d] text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      Español
                    </button>
                    <button
                      type="button"
                      onClick={() => openBuildingAssistant('en')}
                      className="px-2 py-0.5 rounded-full bg-[#f4f1eb] hover:bg-[#142d3d] hover:text-white text-[#142d3d] text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      English
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#17242e] bg-[#f4f1eb] rounded-xl px-4 py-3 font-medium">
                  {bi.assistant.openLabel}
                </p>
                <button
                  type="button"
                  onClick={() => openBuildingAssistant(isEs ? 'es' : 'en')}
                  className="w-full bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white cursor-pointer"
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
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="relative h-[400px] rounded-[24px] overflow-hidden shadow-[0_18px_50px_rgba(16,36,50,0.12)] border border-[#e5e7e5]">
              <Image
                src="/raster/bi/bi-building-ai-visualizer.webp"
                alt="Building App — buildingapp.us"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Audience card */}
            <div className="bi-card p-6 border-l-4 border-l-[#d68a50]">
              <h3 className="font-heading font-bold text-lg text-[#17242e]">
                {t.appAudienceTitle}
              </h3>
              <p className="text-sm text-[#66737c] mt-2 leading-relaxed">
                {t.appAudienceDesc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <p className="bi-eyebrow">{t.appEyebrow}</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2">
                {t.appTitle}
              </h2>
              <p className="text-[#66737c] leading-relaxed mt-3">{t.appDesc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* What it does */}
              <div className="bg-white rounded-2xl border border-[#e5e7e5] p-5">
                <h3 className="font-heading font-bold text-base text-[#142d3d] mb-3">
                  {t.appWhatTitle}
                </h3>
                <ul className="space-y-2.5">
                  {t.appWhatList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#17242e]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50] shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How it works */}
              <div className="bg-white rounded-2xl border border-[#e5e7e5] p-5">
                <h3 className="font-heading font-bold text-base text-[#142d3d] mb-3">
                  {t.appHowTitle}
                </h3>
                <div className="space-y-2">
                  {t.appSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#f4f1eb]/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#17242e]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified App Platforms: buildingapp.us + Apple App Store */}
            <div className="rounded-2xl bg-[#142d3d] text-white p-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href={apps.web_app_url || 'https://buildingapp.us/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white"
                >
                  <Globe className="w-4 h-4" />
                  <span>{t.webAppBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={apps.apple_app_store_url || 'https://apps.apple.com/us/app/building-innovation-ai/id6814202053'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb]"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>{t.appStoreBtn}</span>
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
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2">
                {t.customTitle}
              </h2>
              <p className="text-[#66737c] mt-3 leading-relaxed">{t.customIntro}</p>
            </div>
            <a
              href={customWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white shrink-0"
            >
              <span>{t.customCta}</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.customSteps.map((st) => (
              <div key={st.step} className="bi-card p-6 border-t-4 border-t-[#245b77]">
                <span className="font-heading font-extrabold text-3xl text-[#d68a50] block">
                  {st.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#17242e] mt-3 leading-snug">
                  {st.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Beneficios (5 Custom Architectural Emblems) + 8. Sectores */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.benefitsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.benefitsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.benefits.map((ben, idx) => {
              const Emblem = TECH_BENEFIT_EMBLEMS[idx % TECH_BENEFIT_EMBLEMS.length];
              return (
                <div key={idx} className="bi-card group p-6 hover:border-[#d68a50]/60 transition-colors">
                  <div className="mb-4">
                    <IconContainerFrame index={idx}>
                      <Emblem />
                    </IconContainerFrame>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#17242e]">{ben.title}</h3>
                  <p className="text-xs text-[#66737c] mt-2 leading-relaxed">{ben.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 8. Sectores */}
          <div className="mt-12 bg-white rounded-[22px] border border-[#e5e7e5] p-7 sm:p-8 space-y-4">
            <div>
              <p className="bi-eyebrow">{t.sectorsEyebrow}</p>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#17242e] mt-1">
                {t.sectorsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {t.sectors.map((sec, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full bg-[#f4f1eb] text-[#17242e] text-sm font-bold"
                >
                  {sec}
                </span>
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#66737c] font-medium">
              {t.sectorsNote}
            </p>
          </div>
        </div>
      </section>

      {/* 9. Clientes en producción (100% Building Innovation — custom glyphs) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.clientsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.clientsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.clients.map((cl, idx) => (
              <div key={idx} className="bi-card p-8 space-y-4 border-t-4 border-t-[#d68a50]">
                <div className="flex items-center justify-between gap-3">
                  <IconContainerFrame>
                    {idx === 0 ? <IconArchitecturalSlab /> : <IconBuildingAINeural />}
                  </IconContainerFrame>
                  <span className="px-3 py-1 rounded-full bg-[#f4f1eb] text-[#245b77] text-xs font-bold uppercase tracking-wider">
                    {cl.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-[#17242e]">{cl.name}</h3>
                <p className="text-sm text-[#66737c] leading-relaxed">{cl.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Cierre */}
      <section className="py-16 bg-[#142d3d] bi-arch-grid text-white">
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
              className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.closingPrimary}</span>
            </a>
            <a
              href={advisorWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb]"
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
