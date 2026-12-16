'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import { useLanguage } from '../../utils/LanguageContext';
import { getWhatsappLink } from '../../utils/siteSettings';
import { InkThemeToggleButton } from '../ui/LiquidInkEngine';

export default function NavBar() {
  const { language, switchLanguage, bi } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef(null);

  const handleLangChange = (targetLang) => {
    switchLanguage(targetLang);
    const current = pathname || '/';
    const stripped = current.replace(/^\/(es|en)(?=\/|$)/, '') || '/';
    const nextPath =
      targetLang === 'en' ? stripped : `/es${stripped === '/' ? '/' : stripped}`;
    router.push(nextPath);
  };

  useEffect(() => {
    setDropOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 h-[82px] bg-white/95 backdrop-blur-md border-b border-black/10">
      <div className="bi-wrap h-full flex items-center justify-between gap-4">
        {/* Left: Brand Lockup */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Building Innovation Home"
        >
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            <Image
              src="/logo.png"
              alt="Building Innovation"
              width={40}
              height={40}
              priority
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
            />
          </div>
          <div className="leading-none min-w-0 notranslate" translate="no">
            <span className="block font-heading font-extrabold text-[13px] sm:text-[17px] tracking-[-0.04em] text-[#102A43] truncate">
              BUILDING INNOVATION
            </span>
            <small className="block text-[7.5px] sm:text-[9px] tracking-[0.14em] sm:tracking-[0.2em] text-[#475569] font-bold uppercase mt-0.5 truncate">
              WE DESIGN THE FUTURE
            </small>
          </div>
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-[#102A43]">
          <Link
            href="/"
            className={`transition-colors hover:text-[#2563EB] ${
              isActive('/') ? 'text-[#2563EB]' : ''
            }`}
          >
            {bi.nav.home}
          </Link>

          {/* Dropdown Unidades de negocio */}
          <div
            ref={dropRef}
            className="relative"
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/unidades"
                className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#2563EB] ${
                  isActive('/unidades') || isActive('/catalogo') ? 'text-[#2563EB]' : ''
                }`}
              >
                {bi.nav.units}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    dropOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            </div>

            {dropOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[470px] z-50">
                <div className="bg-white rounded-[20px] shadow-[0_22px_55px_rgba(16,42,67,0.14)] border border-[#E2E8F0] p-3.5 grid grid-cols-2 gap-3">
                  {/* Card 1: Building Innovation + direct catalog link */}
                  <div className="rounded-[14px] bg-[#F1F5F9]/75 hover:bg-[#F1F5F9] p-3 transition-colors flex flex-col justify-between border border-transparent hover:border-[#2563EB]/40">
                    <Link href="/unidades/building-innovation" className="block group">
                      <div className="relative h-24 w-full rounded-[10px] overflow-hidden mb-2.5 bg-[#102A43]">
                        <Image
                          src="/raster/bi/bi-units-card-innovation.webp"
                          alt={bi.nav.biCardTitle}
                          fill
                          sizes="210px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span translate="no" className="notranslate block font-heading font-extrabold text-[15px] text-[#102A43] group-hover:text-[#2563EB]">
                        {bi.nav.biCardTitle}
                      </span>
                      <span className="block text-[12px] text-[#475569] leading-snug mt-0.5 font-normal">
                        {bi.nav.biCardDesc}
                      </span>
                    </Link>
                    <Link
                      href="/catalogo"
                      className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#1D4ED8] hover:text-[#2563EB] transition-colors pt-2 border-t border-black/10"
                    >
                      <span>{bi.nav.biCatalogLink}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Card 2: Building IA */}
                  <div className="rounded-[14px] bg-[#F1F5F9]/75 hover:bg-[#F1F5F9] p-3 transition-colors flex flex-col justify-between border border-transparent hover:border-[#2563EB]/40">
                    <Link href="/unidades/building-ia" className="block group">
                      <div className="relative h-24 w-full rounded-[10px] overflow-hidden mb-2.5 bg-[#102A43]">
                        <Image
                          src="/raster/bi/bi-units-card-ia.webp"
                          alt={bi.nav.techCardTitle}
                          fill
                          sizes="210px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span translate="no" className="notranslate block font-heading font-extrabold text-[15px] text-[#102A43] group-hover:text-[#2563EB]">
                        {bi.nav.techCardTitle}
                      </span>
                      <span className="block text-[12px] text-[#475569] leading-snug mt-0.5 font-normal">
                        {bi.nav.techCardDesc}
                      </span>
                    </Link>
                    <a
                      href="https://buildingapp.us/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#1D4ED8] hover:text-[#2563EB] transition-colors pt-2 border-t border-black/10"
                    >
                      <span>{bi.nav.techAppLink}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/blog"
            className={`transition-colors hover:text-[#2563EB] ${
              isActive('/blog') ? 'text-[#2563EB]' : ''
            }`}
          >
            {bi.nav.blog}
          </Link>

          <Link
            href="/contacto"
            className={`transition-colors hover:text-[#2563EB] ${
              isActive('/contacto') ? 'text-[#2563EB]' : ''
            }`}
          >
            {bi.nav.contact}
          </Link>
        </nav>

        {/* Right: Theme Ink Toggle + Language Toggle + CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <InkThemeToggleButton />
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9]/60 p-0.5 text-[12px] font-bold"
          >
            <button
              type="button"
              onClick={() => handleLangChange('en')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#102A43] text-white'
                  : 'text-[#475569] hover:text-[#102A43]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangChange('es')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                language === 'es'
                  ? 'bg-[#102A43] text-white'
                  : 'text-[#475569] hover:text-[#102A43]'
              }`}
            >
              ES
            </button>
          </div>

          <a
            href={getWhatsappLink(bi.common.waAdvisorPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-bold transition-all hover:-translate-y-0.5 shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{bi.nav.talkAdvisor}</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <InkThemeToggleButton className="w-8 h-8" />
          <div className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9]/60 p-0.5 text-[10px] sm:text-[11px] font-bold">
            <button
              type="button"
              onClick={() => handleLangChange('en')}
              className={`px-1.5 sm:px-2 py-1 rounded-full ${
                language === 'en' ? 'bg-[#102A43] text-white' : 'text-[#475569]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangChange('es')}
              className={`px-1.5 sm:px-2 py-1 rounded-full ${
                language === 'es' ? 'bg-[#102A43] text-white' : 'text-[#475569]'
              }`}
            >
              ES
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-1.5 sm:p-2 rounded-xl border border-[#E2E8F0] text-[#102A43]"
            aria-label={mobileOpen ? bi.nav.menuClose : bi.nav.menuOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2E8F0] shadow-xl px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-3 text-[15px] font-semibold text-[#102A43]">
            <Link href="/" className="py-1" onClick={() => setMobileOpen(false)}>
              {bi.nav.home}
            </Link>
            <Link href="/unidades" className="py-1" onClick={() => setMobileOpen(false)}>
              {bi.nav.units}
            </Link>
            <div className="pl-4 flex flex-col space-y-2 border-l-2 border-[#2563EB]/40 text-[14px] font-medium">
              <Link href="/unidades/building-innovation" onClick={() => setMobileOpen(false)}>
                {bi.nav.biCardTitle}
              </Link>
              <Link href="/catalogo" className="text-[#1D4ED8] font-bold" onClick={() => setMobileOpen(false)}>
                → {bi.nav.biCatalogLink}
              </Link>
              <Link href="/unidades/building-ai" onClick={() => setMobileOpen(false)}>
                {bi.nav.techCardTitle}
              </Link>
              <a
                href="https://buildingapp.us/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] font-bold"
                onClick={() => setMobileOpen(false)}
              >
                → {bi.nav.techAppLink}
              </a>
            </div>
            <Link href="/blog" className="py-1" onClick={() => setMobileOpen(false)}>
              {bi.nav.blog}
            </Link>
            <Link href="/contacto" className="py-1" onClick={() => setMobileOpen(false)}>
              {bi.nav.contact}
            </Link>
          </nav>
          <a
            href={getWhatsappLink(bi.common.waAdvisorPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2563EB] text-white text-[14px] font-bold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{bi.nav.talkAdvisor}</span>
          </a>
        </div>
      )}
    </header>
  );
}
