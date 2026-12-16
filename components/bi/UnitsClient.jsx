'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe } from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { IconZeroMaintDiamond } from './BrandIcons';

export default function UnitsClient() {
  const { bi } = useLanguage();
  const u = bi.unitsPage;
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);
  const apps = siteSettings.apps || {};

  return (
    <main className="w-full">
      {/* 1. Banner Compuesto (Lobby arquitectónico + Oficina tecnológica) */}
      <section className="relative overflow-hidden bg-[#0B1625] text-white min-h-[380px] lg:min-h-[450px] flex items-center">
        <Image
          src="/raster/bi/bi-units-banner-split.webp"
          alt={`${u.biTitle} & ${u.techTitle}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,22,37,0.34) 0%, rgba(11,22,37,0.52) 55%, rgba(11,22,37,0.76) 100%)',
          }}
        />
        <span translate="no" className="notranslate absolute bottom-5 left-6 z-10 px-3.5 py-1.5 rounded-full bg-[#0B1625]/75 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider">
          {u.leftBadge}
        </span>
        <span translate="no" className="notranslate absolute bottom-5 right-6 z-10 px-3.5 py-1.5 rounded-full bg-[#2563EB]/90 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
          {u.rightBadge}
        </span>

        <div className="relative z-10 w-full flex items-center justify-center px-5 py-16">
          <div className="max-w-3xl text-center bg-[#0B1625]/78 backdrop-blur-md border border-white/15 rounded-[24px] p-7 sm:p-10 shadow-xl">
            <p className="bi-eyebrow text-[#38BDF8]">{u.eyebrow}</p>
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-[1.08] text-white mt-2">
              {u.title}
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Introducción */}
      <section className="py-16 bg-white">
        <div className="bi-wrap max-w-4xl text-center">
          <p className="text-[#102A43] text-lg sm:text-xl leading-relaxed font-medium">
            {u.introBody}
          </p>
        </div>
      </section>

      {/* 3 & 4. Tarjetas de las dos unidades (Distinct images) */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Tarjeta Building Innovation */}
          <article className="bi-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="relative h-60 w-full rounded-[18px] overflow-hidden mb-6">
                <Image
                  src="/raster/bi/bi-units-card-innovation.webp"
                  alt={u.biTitle}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <h2 translate="no" className="notranslate font-heading font-extrabold text-3xl text-[#102A43]">
                {u.biTitle}
              </h2>
              <p className="text-[#475569] mt-3 leading-relaxed">
                {u.biDesc}
              </p>
              <ul className="mt-5 space-y-2.5">
                {u.biPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-[#102A43]">
                    <span className="mt-0.5 shrink-0 scale-75">
                      <IconZeroMaintDiamond />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/unidades/building-innovation"
                className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
              >
                <span>{u.biCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/catalogo"
                className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
              >
                <span>{u.biSecondary}</span>
              </Link>
            </div>
          </article>

          {/* Tarjeta Building IA */}
          <article className="bi-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="relative h-60 w-full rounded-[18px] overflow-hidden mb-6">
                <Image
                  src="/raster/bi/bi-units-card-ia.webp"
                  alt={u.techTitle}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <h2 translate="no" className="notranslate font-heading font-extrabold text-3xl text-[#102A43]">
                {u.techTitle}
              </h2>
              <p className="text-[#475569] mt-3 leading-relaxed">
                {u.techDesc}
              </p>
              <ul className="mt-5 space-y-2.5">
                {u.techPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-[#102A43]">
                    <span className="mt-0.5 shrink-0 scale-75">
                      <IconZeroMaintDiamond />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/unidades/building-ia"
                className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
              >
                <span>{u.techCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={apps.web_app_url || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
              >
                <Globe className="w-4 h-4 text-[#2563EB]" />
                <span>{u.techSecondary}</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Cierre */}
      <section className="py-16 bg-white">
        <div className="bi-wrap">
          <div className="rounded-[26px] bg-[#102A43] bi-arch-grid text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                {u.closingTitle}
              </h2>
              <p className="text-[#d4dce1] mt-2 max-w-xl text-sm sm:text-base">
                {u.closingDesc}
              </p>
            </div>
            <a
              href={advisorWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{u.closingCta}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
