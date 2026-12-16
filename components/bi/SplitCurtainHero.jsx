'use client';

import { useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import WhatsAppIcon from '../ui/WhatsAppIcon';

const KINETIC_RADIUS = 155;

/**
 * Scroll-parting dual-unit monolith curtain hero (Style 3):
 * - Opens to a parallax architectural showroom backdrop with subtle cursor spotlight.
 * - Real-time per-letter spring physics on the main headline ("We design the future of building").
 * - Driven by a single rAF loop writing transforms directly to refs (zero React re-renders per frame).
 */
export default function SplitCurtainHero({ isEs, heroCopy, advisorWaHref, webAppUrl }) {
  const stageRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const overlayRef = useRef(null);
  const bgRef = useRef(null);
  const glowRef = useRef(null);
  const charRefs = useRef([]);

  const headlineWords = useMemo(() => {
    const raw = (heroCopy?.title || 'We design the future of building').trim();
    return raw.split(/\s+/);
  }, [heroCopy?.title]);

  useEffect(() => {
    const stage = stageRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const overlay = overlayRef.current;
    const bg = bgRef.current;
    const glow = glowRef.current;
    if (!stage || !left || !right || !overlay) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canHover =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: hover)').matches;

    const charStates = charRefs.current
      .filter(Boolean)
      .map((el) => ({ el, x: 0, y: 0, rot: 0, scale: 1 }));

    let rafId = 0;
    let current = 0;
    let ptrX = -9999;
    let ptrY = -9999;
    let parallaxX = 0;
    let parallaxY = 0;
    let targetPX = 0;
    let targetPY = 0;

    const onPointerMove = (e) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (reduced || !canHover) return;
      targetPX = (e.clientX / window.innerWidth - 0.5) * -26;
      targetPY = (e.clientY / window.innerHeight - 0.5) * -18;
      if (glow) {
        glow.style.transform = `translate3d(${ptrX - 230}px, ${ptrY - 230}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      ptrX = -9999;
      ptrY = -9999;
      targetPX = 0;
      targetPY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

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

      if (bg) {
        parallaxX += (targetPX - parallaxX) * 0.08;
        parallaxY += (targetPY - parallaxY) * 0.08;
        bg.style.transform = `translate3d(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0) scale(${(1.06 - eased * 0.03).toFixed(4)})`;
      }

      if (!reduced && canHover && eased > 0.25) {
        for (let i = 0; i < charStates.length; i++) {
          const item = charStates[i];
          const r = item.el.getBoundingClientRect();
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.5;
          const dx = cx - ptrX;
          const dy = cy - ptrY;
          const dist = Math.hypot(dx, dy);

          let tx = 0;
          let ty = 0;
          let trot = 0;
          let tscale = 1;
          if (dist < KINETIC_RADIUS && dist > 0.1) {
            const force = Math.pow(1 - dist / KINETIC_RADIUS, 1.6);
            tx = (dx / dist) * force * 13;
            ty = (dy / dist) * force * 15 - force * 10;
            trot = (dx / KINETIC_RADIUS) * force * 8;
            tscale = 1 + force * 0.14;
            item.el.style.color = '#38BDF8';
            item.el.style.textShadow = '0 0 24px rgba(56,189,248,0.55)';
          } else {
            item.el.style.color = '#FFFFFF';
            item.el.style.textShadow = '';
          }

          item.x += (tx - item.x) * 0.18;
          item.y += (ty - item.y) * 0.18;
          item.rot += (trot - item.rot) * 0.18;
          item.scale += (tscale - item.scale) * 0.18;

          item.el.style.transform = `translate3d(${item.x.toFixed(2)}px, ${item.y.toFixed(2)}px, 0) rotate(${item.rot.toFixed(2)}deg) scale(${item.scale.toFixed(3)})`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [headlineWords]);

  const handleOpenScroll = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const targetY = stage.offsetTop + (stage.offsetHeight - window.innerHeight) * 0.86;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  let runningCharIndex = 0;

  return (
    <section
      ref={stageRef}
      aria-label={isEs ? 'Portada interactiva Building Innovation' : 'Building Innovation interactive showcase'}
      className="relative h-[220svh] bg-[#0B1625] border-b border-[#E2E8F0]"
    >
      <div className="sticky top-[82px] h-[calc(100svh-82px)] overflow-hidden flex items-center justify-center">
        {/* Revealed Architectural Showroom Image Backdrop + Mouse-Reactive Kinetic Headline */}
        <div className="absolute inset-0 bg-[#0B1625] overflow-hidden flex items-center justify-center px-5">
          <div
            ref={bgRef}
            aria-hidden="true"
            className="absolute -inset-7 will-change-transform bg-cover bg-center"
            style={{ backgroundImage: "url('/raster/bi/bi-hero-slide-1-showroom.webp')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(11,22,37,0.58) 0%, rgba(11,22,37,0.84) 100%)',
            }}
          />
          <div className="absolute inset-0 bi-arch-grid opacity-30 pointer-events-none" />
          <div
            ref={glowRef}
            aria-hidden="true"
            className="hidden lg:block absolute w-[460px] h-[460px] rounded-full pointer-events-none will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(56,189,248,0.09) 42%, transparent 72%)',
              transform: 'translate3d(-999px, -999px, 0)',
            }}
          />

          <div
            className="relative z-10 max-w-4xl text-center bg-[#0B1625]/48 backdrop-blur-md border border-white/15 rounded-[28px] px-6 py-8 sm:px-10 sm:py-12 shadow-[0_28px_70px_rgba(0,0,0,0.42)]"
            style={{ color: '#FFFFFF' }}
          >
            <span
              translate="no"
              className="notranslate inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#38BDF8]/35 text-[11px] uppercase tracking-[0.18em] font-bold text-[#38BDF8] mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              {heroCopy.eyebrow}
            </span>

            <h1
              aria-label={heroCopy.title}
              style={{ color: '#FFFFFF' }}
              className="font-heading font-extrabold text-[34px] sm:text-[52px] lg:text-[66px] leading-[1.06] text-white tracking-[-0.03em] select-none cursor-default"
            >
              {headlineWords.map((word, wIdx) => {
                const lower = word.toLowerCase();
                const isAccentWord = lower === 'future' || lower === 'futuro';
                return (
                  <span
                    key={`${word}-${wIdx}`}
                    className={`inline-flex whitespace-nowrap mx-[0.13em] ${
                      isAccentWord ? 'font-serif-italic' : ''
                    }`}
                  >
                    {Array.from(word).map((ch, cIdx) => {
                      const idx = runningCharIndex++;
                      return (
                        <span
                          key={`${wIdx}-${cIdx}`}
                          ref={(el) => {
                            charRefs.current[idx] = el;
                          }}
                          className="inline-block will-change-transform transition-colors duration-150"
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            <p className="text-[#E2E8F0] text-base sm:text-xl leading-relaxed mt-5 max-w-2xl mx-auto">
              {heroCopy.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/unidades"
                className="bi-pill-btn bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_10px_26px_rgba(37,99,235,0.34)]"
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
                className="bi-pill-btn bi-glass-pill text-white hover:bg-white/20"
              >
                <Globe className="w-4 h-4 text-[#38BDF8]" />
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
            <span
              translate="no"
              className="notranslate absolute bottom-6 left-4 sm:left-7 px-3.5 py-1.5 rounded-full bg-[#0B1625]/82 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-white"
            >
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
            <span
              translate="no"
              className="notranslate absolute bottom-6 right-4 sm:right-7 px-3.5 py-1.5 rounded-full bg-[#2563EB] text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-white shadow-md"
            >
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
