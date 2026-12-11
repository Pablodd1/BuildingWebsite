'use client';

import Footer from '../components/footer/main';
import NavBar from '../components/navbar/main';
import VirtualFrontDesk from '../components/ui/VirtualFrontDesk';
import CookieConsent from '../components/ui/CookieConsent';
import { LiquidInkProvider } from '../components/ui/LiquidInkEngine';
import Providers from './providers';

export default function RootLayoutClient({ children, lang }) {
  return (
    <Providers lang={lang}>
      <LiquidInkProvider>
        <div
          id="page-root"
          data-ink-root="true"
          data-theme="light"
          className="min-h-screen flex flex-col bg-white text-[#102A43]"
        >
          <NavBar />
          <div className="flex-1">{children}</div>
          <Footer />
          <VirtualFrontDesk />
          <CookieConsent />
        </div>
      </LiquidInkProvider>
    </Providers>
  );
}
