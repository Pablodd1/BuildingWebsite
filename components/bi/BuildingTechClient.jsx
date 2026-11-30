'use client';

import Image from 'next/image';
import {
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Mail,
  MessageCircle,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { openBuildingAssistant } from '../ui/VirtualFrontDesk';

const SERVICE_ICONS = [Bot, Smartphone, Code2];
const BENEFIT_ICONS = [Clock, TrendingUp, Users, Sparkles, BarChart3];

export default function BuildingTechClient() {
  const { bi, isEs } = useLanguage();
  const t = bi.techPage;
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);

  const demoWaUrl = getWhatsappLink(
    isEs
      ? 'Hola Building Tech, quiero agendar una demo gratis de sus herramientas con IA.'
      : 'Hello Building Tech, I would like to book a free demo of your AI tools.'
  );

  const appAccessWaUrl = getWhatsappLink(
    isEs
      ? 'Hola Building Tech, quiero enlace de descarga de Building App.'
      : 'Hello Building Tech, I would like the download link for Building App.'
  );

  const customWaUrl = getWhatsappLink(
    isEs
      ? 'Hola Building Tech, quiero contarles mi proyecto de desarrollo a la medida con IA.'
      : 'Hello Building Tech, I want to tell you about my custom AI software project.'
  );

  return (
    <main className="w-full">
      {/* 1. Banner Principal (Video) */}
      <section className="relative min-h-[540px] flex items-center text-white bg-[#142d3d] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/raster/blog/inteligencia-artificial-construccion-remodelacion-portada-unitec.webp"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(16,31,41,0.94) 0%, rgba(20,45,61,0.78) 60%, rgba(36,91,119,0.5) 100%)',
          }}
        />
        <div className="bi-wrap relative z-10 py-20">
          <div className="max-w-3xl">
            <p className="bi-eyebrow">{t.eyebrow}</p>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] text-white mt-3">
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
                className="bi-pill-btn bg-white text-[#142d3d] hover:bg-[#f4f1eb]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.heroPrimary}</span>
              </a>
              <button
                type="button"
                onClick={openBuildingAssistant}
                className="bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>{t.heroSecondary}</span>
              </button>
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
            <p className="text-[#17242e] font-medium leading-relaxed">{t.whatP3}</p>
          </div>
          <div className="lg:col-span-6 relative h-[360px] sm:h-[440px] rounded-[24px] overflow-hidden shadow-[0_18px_50px_rgba(16,36,50,0.1)]">
            <Image
              src="/raster/blog/inteligencia-artificial-remodelacion-antes-despues-unitec.webp"
              alt={t.whatTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Lo que hacemos (3 tarjetas) */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.servicesEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.servicesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.services.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div key={idx} className="bi-card p-7">
                  <div className="w-12 h-12 rounded-2xl bg-[#f6e7da] text-[#d68a50] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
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
                  <CheckCircle2 className="w-4 h-4 text-[#d68a50] shrink-0 mt-0.5" />
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={openBuildingAssistant}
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
                  src="/raster/blog/asistente-virtual-ia-chatbot-unitec.webp"
                  alt={t.botTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#e5e7e5] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#245b77]">
                  <span className="w-2 h-2 rounded-full bg-[#278d62]" />
                  <span>{bi.assistant.onlineBadge}</span>
                </div>
                <p className="text-sm text-[#17242e] bg-[#f4f1eb] rounded-xl px-4 py-2.5">
                  {bi.assistant.openLabel}
                </p>
                <button
                  type="button"
                  onClick={openBuildingAssistant}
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

      {/* 5. Producto Estrella #2: Building App */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="relative h-[420px] rounded-[24px] overflow-hidden shadow-[0_18px_50px_rgba(16,36,50,0.12)] border border-[#e5e7e5]">
              <Image
                src="/raster/blog/inteligencia-artificial-remodelacion-app-building-innovation.webp"
                alt="Building App"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Audience card: Made for people who need answers now */}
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
                      <CheckCircle2 className="w-4 h-4 text-[#d68a50] shrink-0 mt-0.5" />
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

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={appAccessWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white"
              >
                <Smartphone className="w-4 h-4" />
                <span>{t.appStoreBtn}</span>
              </a>
              <a
                href={appAccessWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn border border-[#142d3d]/25 text-[#142d3d] hover:bg-white"
              >
                <Smartphone className="w-4 h-4" />
                <span>{t.playStoreBtn}</span>
              </a>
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

      {/* 7. Beneficios + 8. Sectores */}
      <section className="py-20 bg-[#f4f1eb]">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.benefitsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.benefitsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.benefits.map((ben, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <div key={idx} className="bi-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#f6e7da] text-[#d68a50] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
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

      {/* 9. Clientes (UNITEC USA Design & Building Innovation) */}
      <section className="py-20 bg-white">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{t.clientsEyebrow}</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17242e] mt-2 mb-10">
            {t.clientsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.clients.map((cl, idx) => (
              <div key={idx} className="bi-card p-8 space-y-4">
                <div className="h-10 flex items-center">
                  <Image
                    src={cl.logo}
                    alt={cl.name}
                    width={140}
                    height={40}
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#17242e]">{cl.name}</h3>
                <p className="text-sm text-[#66737c] leading-relaxed">{cl.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Cierre */}
      <section className="py-16 bg-[#142d3d] text-white">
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
                '[Web - Building Innovation] Demo Building Tech'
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
