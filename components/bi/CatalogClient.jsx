'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Bot,
  Download,
  FileText,
  Mail,
  Phone,
  RotateCcw,
  Search,
} from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useLanguage } from '../../utils/LanguageContext';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { LEGACY_LINE_ALIASES } from '../../utils/catalogHelpers';
import { openBuildingAssistant } from '../ui/VirtualFrontDesk';

const PAGE_SIZE = 24;

function normalizeLineParam(raw) {
  if (!raw) return 'ALL';
  return LEGACY_LINE_ALIASES[raw] || raw;
}

export default function CatalogClient({ products = [], lineCounts = [] }) {
  const searchParams = useSearchParams();
  const { bi, isEs } = useLanguage();
  const c = bi.catalog;
  const advisorWaHref = getWhatsappLink(bi.common.waAdvisorPrefill);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [scope, setScope] = useState(searchParams.get('scope') || 'ALL');
  const [lineSlug, setLineSlug] = useState(normalizeLineParam(searchParams.get('line')));
  const [colorFilter, setColorFilter] = useState('ALL');
  const [sizeFilter, setSizeFilter] = useState('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const sParam = searchParams.get('scope');
    const lParam = searchParams.get('line');
    if (qParam !== null) setQuery(qParam);
    if (sParam === 'Interior' || sParam === 'Exterior') setScope(sParam);
    if (lParam) setLineSlug(normalizeLineParam(lParam));
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const sizeOptions = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.formattedDims?.metersLabel && p.formattedDims.metersLabel !== '-') {
        set.add(p.formattedDims.metersLabel);
      }
    });
    return Array.from(set).sort().slice(0, 24);
  }, [products]);

  const colorOptions = [
    { key: 'ALL', label: `${c.filterColor}: ${bi.common.all}` },
    { key: 'blanco', label: isEs ? 'Blanco / Marfil' : 'White / Ivory' },
    { key: 'gris', label: isEs ? 'Gris / Plata' : 'Gray / Silver' },
    { key: 'negro', label: isEs ? 'Negro / Carbón' : 'Black / Charcoal' },
    { key: 'marmol', label: isEs ? 'Mármol / Calacatta' : 'Marble / Calacatta' },
    { key: 'madera', label: isEs ? 'Madera / Roble / Nogal' : 'Wood / Oak / Walnut' },
    { key: 'beige', label: isEs ? 'Arena / Beige / Dorado' : 'Sand / Beige / Gold' },
    { key: 'verde', label: isEs ? 'Verde / Moss' : 'Green / Moss' },
  ];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (scope !== 'ALL' && p.scope !== scope) return false;
      if (lineSlug !== 'ALL' && p.lineSlug !== lineSlug) return false;
      if (colorFilter !== 'ALL' && !p.colors?.includes(colorFilter)) return false;
      if (sizeFilter !== 'ALL' && p.formattedDims?.metersLabel !== sizeFilter) return false;
      if (q) {
        const haystack = `${p.name} ${p.id} ${p.category} ${p.subcategory} ${p.colors?.join(' ')} ${p.formattedDims?.metricLabel} ${p.formattedDims?.imperialLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, query, scope, lineSlug, colorFilter, sizeFilter]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const interiorCollections = lineCounts.filter((l) => l.scope === 'Interior');
  const exteriorCollections = lineCounts.filter((l) => l.scope === 'Exterior');

  const clearAll = () => {
    setQuery('');
    setScope('ALL');
    setLineSlug('ALL');
    setColorFilter('ALL');
    setSizeFilter('ALL');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <main className="w-full">
      {/* 1. Banner con buscador */}
      <section className="bg-[#F1F5F9] border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="bi-wrap">
          <p className="bi-eyebrow">{c.eyebrow}</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#102A43] mt-2 max-w-3xl">
            {c.title}
          </h1>
          <p className="text-[#475569] mt-3 max-w-2xl text-base">{c.subtitle}</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setVisibleCount(PAGE_SIZE);
            }}
            className="mt-7 flex flex-col sm:flex-row gap-3 max-w-3xl"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder={c.searchPlaceholder}
                aria-label={c.searchPlaceholder}
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-[#dce2e4] text-sm text-[#102A43] focus:outline-none focus:border-[#1D4ED8] shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer shrink-0"
            >
              <span>{c.searchBtn}</span>
            </button>
          </form>
        </div>
      </section>

      {/* 2. Colecciones visuales divididas en Interior y Exterior */}
      <section className="py-12 bg-white border-b border-[#E2E8F0]">
        <div className="bi-wrap space-y-8">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43]">
            {c.collectionsTitle}
          </h2>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8] mb-3">
              {c.interiorLabel}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {interiorCollections.map((col) => {
                const selected = lineSlug === col.slug;
                return (
                  <button
                    key={col.slug}
                    type="button"
                    onClick={() => {
                      setScope('Interior');
                      setLineSlug(selected ? 'ALL' : col.slug);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`text-left rounded-2xl p-2.5 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#102A43] text-white border-[#102A43] shadow-md'
                        : 'bg-[#F1F5F9]/70 text-[#102A43] border-[#E2E8F0] hover:border-[#2563EB]'
                    }`}
                  >
                    <div className="relative h-16 w-full rounded-xl overflow-hidden mb-2 bg-[#102A43]">
                      <Image
                        src={col.image}
                        alt={isEs ? col.title_es : col.title_en}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </div>
                    <span className="block text-[11px] font-bold leading-tight line-clamp-2">
                      {isEs ? col.title_es : col.title_en}
                    </span>
                    <span
                      className={`block text-[10px] mt-1 ${
                        selected ? 'text-[#d4dce1]' : 'text-[#475569]'
                      }`}
                    >
                      {col.count} SKUs
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              {c.exteriorLabel}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {exteriorCollections.map((col) => {
                const selected = lineSlug === col.slug;
                return (
                  <button
                    key={col.slug}
                    type="button"
                    onClick={() => {
                      setScope('Exterior');
                      setLineSlug(selected ? 'ALL' : col.slug);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`text-left rounded-2xl p-3 border transition-all cursor-pointer flex items-center gap-3 ${
                      selected
                        ? 'bg-[#102A43] text-white border-[#102A43] shadow-md'
                        : 'bg-[#F1F5F9]/70 text-[#102A43] border-[#E2E8F0] hover:border-[#2563EB]'
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-[#102A43]">
                      <Image
                        src={col.image}
                        alt={isEs ? col.title_es : col.title_en}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-bold leading-snug">
                        {isEs ? col.title_es : col.title_en}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selected ? 'text-[#d4dce1]' : 'text-[#475569]'
                        }`}
                      >
                        {col.count} SKUs
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filtros + 4. Grilla de productos (SIN PRECIOS NI CARRITO) */}
      <section className="py-14 bg-white">
        <div className="bi-wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E8F0]">
            <div className="flex flex-wrap items-center gap-2">
              {['ALL', 'Interior', 'Exterior'].map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => {
                    setScope(sc);
                    if (sc === 'ALL') setLineSlug('ALL');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    scope === sc
                      ? 'bg-[#102A43] text-white border-[#102A43]'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#102A43]'
                  }`}
                >
                  {sc === 'ALL' ? bi.common.all : sc}
                </button>
              ))}

              <select
                value={lineSlug}
                onChange={(e) => {
                  setLineSlug(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label={c.filterCollection}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F1F5F9] border border-[#E2E8F0] text-[#102A43]"
              >
                <option value="ALL">{c.allCollections}</option>
                {lineCounts.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {isEs ? l.title_es : l.title_en} ({l.count})
                  </option>
                ))}
              </select>

              <select
                value={colorFilter}
                onChange={(e) => {
                  setColorFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label={c.filterColor}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F1F5F9] border border-[#E2E8F0] text-[#102A43]"
              >
                {colorOptions.map((col) => (
                  <option key={col.key} value={col.key}>
                    {col.label}
                  </option>
                ))}
              </select>

              <select
                value={sizeFilter}
                onChange={(e) => {
                  setSizeFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label={c.filterSize}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F1F5F9] border border-[#E2E8F0] text-[#102A43] max-w-[240px]"
              >
                <option value="ALL">{c.sizeFilterAll}</option>
                {sizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              {(query || scope !== 'ALL' || lineSlug !== 'ALL' || colorFilter !== 'ALL' || sizeFilter !== 'ALL') && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold text-[#2563EB] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{c.clearFilters}</span>
                </button>
              )}
            </div>

            <p className="text-xs font-bold text-[#475569]">
              <strong className="text-[#102A43]">{filteredProducts.length}</strong> {c.resultsCount}
            </p>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="bi-card p-12 text-center max-w-xl mx-auto">
              <h3 className="font-heading font-bold text-xl text-[#102A43]">{c.noResultsTitle}</h3>
              <p className="text-sm text-[#475569] mt-2">{c.noResultsDesc}</p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] cursor-pointer"
                >
                  {c.clearFilters}
                </button>
                <button
                  type="button"
                  onClick={openBuildingAssistant}
                  className="bi-pill-btn bg-[#2563EB] text-white cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  <span>{c.askAi}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visibleProducts.map((product) => {
                  const waQuoteUrl = getWhatsappLink(
                    isEs
                      ? `Hola Building Innovation, quiero cotizar ${product.name} (Código: ${product.id}).`
                      : `Hello Building Innovation, I would like a quote for ${product.name} (Code: ${product.id}).`
                  );
                  const colorLabels = isEs ? product.colorLabelsEs : product.colorLabelsEn;
                  return (
                    <article
                      key={product.id}
                      className="bi-card overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-all"
                    >
                      <div>
                        <Link
                          href={`/catalogo/${product.id}`}
                          className="relative h-52 w-full block bg-[#F1F5F9] overflow-hidden"
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#edf2f3] text-[#1D4ED8] text-[10px] font-bold uppercase">
                              {product.scope}
                            </span>
                            <span className="text-[11px] font-mono text-[#475569]">
                              SKU {product.id}
                            </span>
                          </div>
                          <Link href={`/catalogo/${product.id}`} className="block">
                            <h3 className="font-heading font-bold text-sm text-[#102A43] line-clamp-2 group-hover:text-[#1D4ED8] pt-1">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-[11px] text-[#475569]">
                            {isEs
                              ? product.formattedDims?.metricLabel
                              : product.formattedDims?.imperialLabel}
                          </p>
                          {colorLabels?.length > 0 && (
                            <p className="text-[11px] text-[#1D4ED8] font-semibold">
                              {c.colorsAvailableLabel} {colorLabels.join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 flex flex-col gap-2">
                        <Link
                          href={`/catalogo/${product.id}`}
                          className="w-full text-center px-3 py-2 rounded-full border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9] text-xs font-bold transition-colors"
                        >
                          {c.viewSheet}
                        </Link>
                        <a
                          href={waQuoteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center px-3 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors"
                        >
                          {c.quoteWa}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white cursor-pointer"
                  >
                    <span>
                      {c.loadMore} ({filteredProducts.length - visibleCount})
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 6. Asistente IA + 7. Descargas PDF */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="bi-wrap grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bi-card p-8 flex flex-col justify-between">
            <div>
              <span className="bi-eyebrow">{bi.assistant.onlineBadge}</span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43] mt-2">
                {c.assistantBannerTitle}
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                {c.assistantBannerDesc}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openBuildingAssistant}
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>{c.assistantBannerChat}</span>
              </button>
              <a
                href={siteSettings.primary_phone_href}
                className="bi-pill-btn border border-[#102A43]/20 text-[#102A43] hover:bg-[#F1F5F9]"
              >
                <Phone className="w-4 h-4" />
                <span>{c.assistantBannerCall}</span>
              </a>
            </div>
          </div>

          <div className="bi-card p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
                PDF
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102A43] mt-2">
                {c.downloadsTitle}
              </h2>
              <p className="text-sm text-[#475569] mt-2">{c.downloadsDesc}</p>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={isEs ? siteSettings.catalog_pdfs.es : siteSettings.catalog_pdfs.en}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#102A43] hover:bg-[#1D4ED8] text-white flex-1"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="truncate">{c.downloadPdfBtn}</span>
              </a>
              <a
                href={isEs ? siteSettings.catalog_pdfs.en : siteSettings.catalog_pdfs.es}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn border border-[#102A43]/25 text-[#102A43] hover:bg-[#F1F5F9] flex-1"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span className="truncate">{c.otherLangPdf}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Ayuda: ¿No encuentras lo que buscas? */}
      <section className="py-14 bg-[#102A43] text-white">
        <div className="bi-wrap flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              {c.helpTitle}
            </h2>
            <p className="text-[#d4dce1] mt-2 text-sm sm:text-base">{c.helpDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={advisorWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{c.helpWa}</span>
            </a>
            <a
              href={siteSettings.primary_phone_href}
              className="bi-pill-btn bg-white text-[#102A43] hover:bg-[#F1F5F9]"
            >
              <Phone className="w-4 h-4" />
              <span>{c.helpCall}</span>
            </a>
            <a
              href={`mailto:${siteSettings.public_email}`}
              className="bi-pill-btn bg-white/15 hover:bg-white/25 text-white border border-white/20"
            >
              <Mail className="w-4 h-4" />
              <span>{c.helpEmail}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
