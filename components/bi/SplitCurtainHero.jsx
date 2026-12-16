'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';

/**
 * Scroll-parting dual-unit monolith curtain hero (Style 3).
 * Uses a single rAF loop writing transforms directly to refs (zero React re-renders per scroll frame).
 */
export default function SplitCurtainHero({ isEs, heroCopy, advisorWaHref, webAppUrl }) {
  const stageRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const overlay = overlayRef.current;
    if (!stage || !left || !right || !overlay) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let current = 0;

    const tick = () => {
      const rect = stage.getBoundingClientRect();
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / total));
      current = reduced ? raw : current + (raw - current) * 0.14;

      const p = Math.min(1, Math.max(0, (current - 0.05) / 0.78));
      const eased = 1 - Math.pow(1 - p, 3);

      left.style.transform = `translate3d(${-eased * 102}%, 0, 0)`;
      right.style.transform = `translate3d(${eased * 102}%, 0, 0)`;

      const titleOpacity = Math.max(0, 1 - eased * 1.85);
      overlay.style.opacity = `${titleOpacity}`;
      overlay.style.transform = `translate3d(0, ${-eased * 44}px, 0)`;
      overlay.style.pointerEvents = titleOpacity > 0.15 ? 'auto' : 'none';

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleOpenScroll = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const targetY = stage.offsetTop + (stage.offsetHeight - window.innerHeight) * 0.86;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      ref={stageRef}
      aria-label={isEs ? 'Portada interactiva Building Innovation' : 'Building Innovation interactive showcase'}
      className="relative h-[220svh] bg-[#0B1625] border-b border-[#E2E8F0]"
    >
      <div className="sticky top-[82px] h-[calc(100svh-82px)] overflow-hidden flex items-center justify-center">
        {/* Revealed Center Stage Underneath the Parting Curtains */}
        <div className="absolute inset-0 bg-white flex items-center justify-center px-5">
          <div className="absolute inset-0 bi-arch-grid opacity-40 pointer-events-none" />
          <div className="relative z-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] uppercase tracking-[0.18em] font-bold text-[#2563EB] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              {heroCopy.eyebrow}
            </span>
            <h1 className="font-heading font-extrabold text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.04] text-[#102A43] tracking-[-0.03em]">
              {heroCopy.title}
            </h1>
            <p className="text-[#475569] text-base sm:text-xl leading-relaxed mt-5 max-w-2xl mx-auto">
              {heroCopy.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/unidades"
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_10px_26px_rgba(37,99,235,0.28)]"
              >
                <span>{heroCopy.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={advisorWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn bg-[#1FA855] hover:bg-[#178B45] text-white shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{heroCopy.ctaSecondary}</span>
              </a>
              <a
                href={webAppUrl || 'https://buildingapp.us/'}
                target="_blank"
                rel="noopener noreferrer"
                className="bi-pill-btn border border-[#E2E8F0] bg-[#F1F5F9] hover:border-[#2563EB] text-[#102A43]"
              >
                <Globe className="w-4 h-4 text-[#2563EB]" />
                <span>buildingapp.us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Parting Dual-Unit Curtain Halves */}
        <div className="absolute inset-0 grid grid-cols-2 pointer-events-none z-20">
          <div ref={leftRef} className="relative overflow-hidden will-change-transform bg-[#0B1625]">
            <Image
              src="/raster/bi/bi-units-card-innovation.webp"
              alt={isEs ? 'Building Innovation — Materiales arquitectónicos' : 'Building Innovation — Architectural materials'}
              fill
              priority
              sizes="50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1625]/35 via-[#0B1625]/25 to-[#0B1625]/70" />
            <span translate="no" className="notranslate absolute bottom-6 left-4 sm:left-7 px-3.5 py-1.5 rounded-full bg-[#0B1625]/82 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-white">
              Building Innovation
            </span>
          </div>

          <div ref={rightRef} className="relative overflow-hidden will-change-transform bg-[#0B1625]">
            <Image
              src="/raster/bi/bi-units-card-ia.webp"
              alt={isEs ? 'Building IA — IAgo y Building App' : 'Building IA — IAgo and Building App'}
              fill
              priority
              sizes="50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1625]/35 via-[#0B1625]/25 to-[#0B1625]/70" />
            <span translate="no" className="notranslate absolute bottom-6 right-4 sm:right-7 px-3.5 py-1.5 rounded-full bg-[#2563EB] text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-white shadow-md">
              Building IA
            </span>
          </div>
        </div>

        {/* Centered Curtain Opening Headline */}
        <div
          ref={overlayRef}
          className="relative z-30 text-center text-white max-w-3xl px-5 will-change-transform"
        >
          <button
            type="button"
            onClick={handleOpenScroll}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B1625]/70 backdrop-blur-md border border-[#38BDF8]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] hover:bg-[#2563EB] hover:text-white transition-colors duration-200 cursor-pointer mb-4"
          >
            {isEs ? 'DESLIZA PARA ABRIR AMBOS MUNDOS ↓' : 'SCROLL TO OPEN BOTH WORLDS ↓'}
          </button>
          <p className="font-heading font-extrabold text-[40px] sm:text-[62px] lg:text-[82px] leading-[0.98] tracking-[-0.035em] drop-shadow-[0_8px_32px_rgba(11,22,37,0.65)]">
            {isEs ? (
              <>
                Diseñamos el <span className="font-serif-italic">futuro</span>
              </>
            ) : (
              <>
                We design the <span className="font-serif-italic">future</span>
              </>
            )}
          </p>
          <p className="text-sm sm:text-lg text-[#E2E8F0] mt-4 max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(11,22,37,0.75)]">
            {isEs
              ? 'Acabados arquitectónicos y Building IA — sede Doral, Miami.'
              : 'Architectural finishes & Building IA — headquartered in Doral, Miami.'}
          </p>
        </div>
      </div>
    </section>
  );
}
