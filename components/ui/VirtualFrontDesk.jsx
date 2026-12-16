'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Bot, Phone, X } from 'lucide-react';
import { siteSettings, getWhatsappLink } from '../../utils/siteSettings';
import { useLanguage } from '../../utils/LanguageContext';
import WhatsAppIcon from './WhatsAppIcon';

export function openBuildingAssistant(preferredLang) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('open-bi-assistant', {
        detail: preferredLang === 'es' || preferredLang === 'en' ? { lang: preferredLang } : {},
      })
    );
  }
}

export default function VirtualFrontDesk() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCatalogPrompt, setShowCatalogPrompt] = useState(false);
  const [dismissedPrompt, setDismissedPrompt] = useState(false);
  const pathname = usePathname();
  const { bi, language } = useLanguage();
  const [assistantLang, setAssistantLang] = useState(language === 'es' ? 'es' : 'en');

  useEffect(() => {
    setAssistantLang(language === 'es' ? 'es' : 'en');
  }, [language]);

  useEffect(() => {
    const handleOpen = (ev) => {
      const requestedLang = ev?.detail?.lang;
      if (requestedLang === 'es' || requestedLang === 'en') {
        setAssistantLang(requestedLang);
      }
      setIsOpen(true);
      setShowCatalogPrompt(false);
    };
    window.addEventListener('open-bi-assistant', handleOpen);
    return () => window.removeEventListener('open-bi-assistant', handleOpen);
  }, []);

  useEffect(() => {
    if (pathname?.startsWith('/catalogo') && !dismissedPrompt && !isOpen) {
      setShowCatalogPrompt(true);
    } else if (!pathname?.startsWith('/catalogo')) {
      setShowCatalogPrompt(false);
    }
  }, [pathname, dismissedPrompt, isOpen]);

  const iframeUrl = `${siteSettings.chatbot_url}?embed=true&brandId=${siteSettings.chatbot_brand_id}&lang=${assistantLang}`;

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-[82px] right-4 sm:right-5 w-[380px] h-[600px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-110px)] rounded-[22px] overflow-hidden bg-white shadow-[0_18px_50px_rgba(16,42,67,0.24)] border border-[#E2E8F0] z-[999999] flex flex-col">
          <div className="bg-[#102A43] text-white px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#1FA855] animate-pulse shrink-0" />
              <span translate="no" className="notranslate text-xs font-heading font-extrabold tracking-wide truncate">
                {bi.assistant.headerTitle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                role="group"
                aria-label={bi.assistant.chooseLang}
                className="inline-flex items-center rounded-full bg-white/10 p-0.5 text-[10px] font-bold border border-white/15"
              >
                <button
                  type="button"
                  onClick={() => setAssistantLang('es')}
                  className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                    assistantLang === 'es'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantLang('en')}
                  className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                    assistantLang === 'en'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={bi.assistant.closeLabel}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#2563EB] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <iframe
            key={assistantLang}
            src={iframeUrl}
            title="Building Innovation — Building IA Virtual Assistant"
            allow="clipboard-read; clipboard-write; microphone; autoplay"
            className="w-full flex-1 border-none bg-white"
          />
        </div>
      )}

      {/* Proactive Catalog Assistant Bubble */}
      {showCatalogPrompt && !isOpen && (
        <div className="fixed bottom-[112px] right-4 sm:right-5 z-[999990] w-[290px] max-w-[calc(100vw-28px)] bg-white rounded-[20px] p-4 shadow-[0_16px_40px_rgba(16,42,67,0.18)] border border-[#E2E8F0]">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#2563EB]">
              <span className="w-2 h-2 rounded-full bg-[#1FA855] animate-pulse" />
              {bi.assistant.onlineBadge}
            </span>
            <button
              type="button"
              onClick={() => {
                setShowCatalogPrompt(false);
                setDismissedPrompt(true);
              }}
              aria-label={bi.assistant.closeLabel}
              className="text-[#475569] hover:text-[#102A43] p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-heading font-extrabold text-[17px] text-[#102A43] leading-tight">
            {bi.assistant.promptTitle}
          </p>
          <p className="text-[13px] text-[#475569] mt-1 leading-snug">
            {bi.assistant.promptBody}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowCatalogPrompt(false);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{bi.assistant.promptChat}</span>
            </button>
            <a
              href={siteSettings.primary_phone_href}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#102A43] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{bi.assistant.promptCall}</span>
            </a>
          </div>
        </div>
      )}

      {/* Compact Bottom-Right Floating Stack: Building IA Assistant + Official WhatsApp */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[999999] flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? bi.assistant.closeLabel : bi.assistant.openLabel}
          title={bi.assistant.openLabel}
          className="inline-flex items-center justify-center gap-2 w-11 h-11 md:w-auto md:px-3.5 md:h-10 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_10px_24px_rgba(37,99,235,0.34)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer text-xs font-bold"
        >
          {isOpen ? <X className="w-[18px] h-[18px] shrink-0" /> : <Bot className="w-[18px] h-[18px] shrink-0" />}
          <span translate="no" className="notranslate hidden md:inline">{bi.assistant.shortLabel}</span>
        </button>

        <a
          href={getWhatsappLink(bi.common.waAdvisorPrefill)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={bi.assistant.whatsappAria}
          title={bi.assistant.whatsappAria}
          className="inline-flex items-center justify-center gap-2 w-11 h-11 md:w-auto md:px-3.5 md:h-10 rounded-full bg-[#1FA855] hover:bg-[#178B45] text-white shadow-[0_10px_24px_rgba(31,168,85,0.32)] hover:-translate-y-0.5 transition-all duration-200 text-xs font-bold"
        >
          <WhatsAppIcon className="w-[18px] h-[18px]" />
          <span translate="no" className="notranslate hidden md:inline">{bi.assistant.whatsappLabel}</span>
        </a>
      </div>
    </>
  );
}
