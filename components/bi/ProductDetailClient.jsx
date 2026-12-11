'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Download,
  Maximize2,
  Phone,
  Ruler,
  X,
} from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { openBuildingAssistant } from '../ui/VirtualFrontDesk';

function buildProductDescription(product, isEs) {
  const metric = product.dimensions?.metric || {};
  const imperial = product.dimensions?.imperial || {};
  const wM = metric.width ? (metric.width / 100).toFixed(2) : null;
  const lM = metric.length ? (metric.length / 100).toFixed(2) : null;
  const areaSqm = product.formattedDims?.areaSqm;
  const areaSqFt = product.formattedDims?.areaSqFt;

  if (product.subcategory === 'LAMINAS MARMOL PVC') {
    if (isEs) {
      return `La elegancia del mármol natural en una lámina liviana que se instala en horas.${
        wM && lM ? ` Medida: ${wM} × ${lM} m` : ''
      }${metric.thickness ? ` · Espesor: ${metric.thickness} ${metric.thicknessUnit || 'mm'}` : ''}${
        areaSqm ? ` · ${areaSqm} m² por lámina.` : '.'
      }`;
    }
    return `The elegance of natural marble in a lightweight sheet you can install in hours.${
      imperial.width && imperial.length
        ? ` Size: ${imperial.width} ${imperial.widthUnit || 'in'} × ${imperial.length} ${imperial.lengthUnit || 'ft'}`
        : ''
    }${
      imperial.thickness
        ? ` · Thickness: ${imperial.thickness} ${imperial.thicknessUnit || 'in'}`
        : ''
    }${areaSqFt ? ` · ${areaSqFt} sq ft per sheet.` : '.'}`;
  }

  if (isEs && product.description) {
    return product.description;
  }

  if (!isEs) {
    const base =
      product.scope === 'Exterior'
        ? 'High-durability exterior architectural finish engineered for fast installation, weather resistance and zero maintenance.'
        : 'High-end interior architectural material designed for fast installation, zero maintenance and 15–25 years of durability.';
    const sizePart =
      imperial.width && imperial.length
        ? ` Size: ${imperial.width} ${imperial.widthUnit || 'in'} × ${imperial.length} ${imperial.lengthUnit || 'ft'}`
        : '';
    const thickPart = imperial.thickness
      ? ` · Thickness: ${imperial.thickness} ${imperial.thicknessUnit || 'in'}`
      : '';
    const areaPart = areaSqFt ? ` · ${areaSqFt} sq ft per unit.` : '';
    return `${base}${sizePart}${thickPart}${areaPart}`;
  }

  return product.description;
}

export default function ProductDetailClient({ product, related = [] }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const { bi, isEs } = useLanguage();
  const c = bi.catalog;
  const d = c.detail;

  const waUrl = getWhatsappLink(
    isEs
      ? `Hola Building Innovation, quiero cotizar el producto ${product.name} (Código: ${product.id}).`
      : `Hello Building Innovation, I would like a quote for ${product.name} (Code: ${product.id}).`
  );

  const metric = product.dimensions?.metric || {};
  const imperial = product.dimensions?.imperial || {};
  const widthMeters = metric.width ? (metric.width / 100).toFixed(2) : null;
  const lengthMeters = metric.length ? (metric.length / 100).toFixed(2) : null;
  const areaSqm = product.formattedDims?.areaSqm;
  const areaSqFt = product.formattedDims?.areaSqFt;
  const descriptionText = buildProductDescription(product, isEs);

  const recommendedUses =
    product.scope === 'Exterior'
      ? isEs
        ? ['Fachadas', 'Terrazas', 'Zonas de piscina', 'Proyectos comerciales exteriores']
        : ['Facades', 'Terraces', 'Pool areas', 'Commercial outdoor projects']
      : isEs
      ? ['Baños y cocinas', 'Salas y habitaciones', 'Oficinas y hoteles', 'Restaurantes y locales comerciales']
      : ['Bathrooms & kitchens', 'Living rooms & bedrooms', 'Offices & hotels', 'Restaurants & retail stores'];

  return (
    <main className="w-full bg-white pb-20">
      {/* Breadcrumb */}
      <div className="bg-[#F1F5F9] border-b border-[#E2E8F0] py-4">
        <div className="bi-wrap flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:text-[#2563EB]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{d.backCatalog}</span>
          </Link>
          <span className="text-xs font-mono text-[#475569]">
            {product.scope} · {product.subcategory} · SKU {product.id}
          </span>
        </div>
      </div>

      {/* Main Product Sheet */}
      <section className="py-12">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Photo Gallery */}
          <div className="lg:col-span-5">
            <div className="relative h-[380px] sm:h-[460px] w-full rounded-[24px] overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom"
                className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#102A43] shadow flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Info & Specs (ZERO PRICE / ZERO CART) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#edf2f3] text-[#1D4ED8] text-xs font-bold uppercase">
                  {product.scope}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#f6e7da] text-[#2563EB] text-xs font-bold uppercase">
                  {product.subcategory}
                </span>
                <span className="text-xs font-mono text-[#475569]">SKU {product.id}</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102A43] leading-tight">
                {product.name}
              </h1>

              {/* Descripción / Description */}
              <div className="mt-5">
                <h2 className="font-heading font-bold text-sm uppercase tracking-[0.14em] text-[#1D4ED8] mb-1.5">
                  {d.descriptionTitle}
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                  {descriptionText}
                </p>
              </div>
            </div>

            {/* Especificaciones / Specifications */}
            <div className="rounded-[20px] bg-[#F1F5F9] border border-[#E2E8F0] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#102A43] mb-4">
                <Ruler className="w-4 h-4 text-[#2563EB]" />
                <span>{d.specsTitle}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <tbody className="divide-y divide-black/10">
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specWidth}</th>
                      <td className="py-2.5 font-bold text-[#102A43]">
                        {imperial.width ? `${imperial.width} ${imperial.widthUnit || 'in'}` : '-'} ·{' '}
                        {widthMeters ? `${widthMeters} m` : metric.width ? `${metric.width} ${metric.widthUnit || 'cm'}` : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specLength}</th>
                      <td className="py-2.5 font-bold text-[#102A43]">
                        {imperial.length ? `${imperial.length} ${imperial.lengthUnit || 'ft'}` : '-'} ·{' '}
                        {lengthMeters ? `${lengthMeters} m` : metric.length ? `${metric.length} ${metric.lengthUnit || 'cm'}` : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specThickness}</th>
                      <td className="py-2.5 font-bold text-[#102A43]">
                        {imperial.thickness ? `${imperial.thickness} ${imperial.thicknessUnit || 'in'} · ` : ''}
                        {metric.thickness ? `${metric.thickness} ${metric.thicknessUnit || 'mm'}` : '-'}
                      </td>
                    </tr>
                    {areaSqm && areaSqFt && (
                      <tr>
                        <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specArea}</th>
                        <td className="py-2.5 font-bold text-[#102A43]">
                          {areaSqFt} sq ft · {areaSqm} m²
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specPacking}</th>
                      <td className="py-2.5 font-bold text-[#102A43]">
                        {product.unit}
                        {product.itemsPerBox ? ` (${product.itemsPerBox})` : ''}
                      </td>
                    </tr>
                    {product.weight ? (
                      <tr>
                        <th className="py-2.5 pr-4 font-semibold text-[#475569]">{d.specWeight}</th>
                        <td className="py-2.5 font-bold text-[#102A43]">{product.weight} kg</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ideal para / Ideal for */}
            <div>
              <h2 className="font-heading font-bold text-lg text-[#102A43] mb-3">{d.usesTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recommendedUses.map((u, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-[#102A43]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{u}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Action Buttons: Ask Our AI Assistant · WhatsApp an Advisor · Call Us · Download Technical Sheet */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={openBuildingAssistant}
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>{c.askAi}</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#1FA855] hover:bg-[#178B45] text-white"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{c.waAdvisorBtn}</span>
              </a>

              <a
                href={siteSettings.primary_phone_href}
                className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white"
              >
                <Phone className="w-4 h-4" />
                <span>{c.callAdvisor}</span>
              </a>

              <a
                href={product.technicalSheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn border border-[#102A43]/25 text-[#102A43] hover:bg-[#F1F5F9]"
              >
                <Download className="w-4 h-4" />
                <span>{c.downloadPdf}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Combina con / Pairs well with */}
      {related.length > 0 && (
        <section className="py-14 bg-[#F1F5F9]">
          <div className="bi-wrap">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43] mb-8">
              {d.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/catalogo/${item.id}`}
                  className="bi-card overflow-hidden group hover:-translate-y-1 transition-transform"
                >
                  <div className="relative h-44 w-full bg-white">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold uppercase text-[#2563EB]">
                      {item.subcategory}
                    </span>
                    <h3 className="font-heading font-bold text-sm text-[#102A43] mt-1 line-clamp-2 group-hover:text-[#1D4ED8]">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#475569] mt-1">
                      {isEs ? item.formattedDims?.metricLabel : item.formattedDims?.imperialLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Zoom Lightbox */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-[999999] bg-black/80 flex items-center justify-center p-5"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white text-[#102A43] flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative max-w-4xl w-full h-[75vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
