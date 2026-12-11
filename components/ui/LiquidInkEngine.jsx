'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../utils/LanguageContext';

const STORAGE_THEME_KEY = 'bi_ink_theme';
const TRANSITION_MS = 360;

const ThemeContext = createContext({
  theme: 'light',
  isTransitioning: false,
  triggerToggle: () => {},
});

export function useInkEngine() {
  return useContext(ThemeContext);
}

export function LiquidInkProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const themeRef = useRef('light');
  const fadeTimerRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Hydrate saved user preference without flicker or scroll jump
  useEffect(() => {
    let initial = 'light';
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        initial = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
    setTheme(initial);
    themeRef.current = initial;
    document.documentElement.setAttribute('data-theme', initial);
    const root = document.getElementById('page-root');
    if (root) root.setAttribute('data-theme', initial);
  }, []);

  const applyTheme = useCallback((nextTheme) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (!prefersReduced) {
      document.documentElement.classList.add('bi-theme-fading');
      setIsTransitioning(true);
    }

    setTheme(nextTheme);
    themeRef.current = nextTheme;
    document.documentElement.setAttribute('data-theme', nextTheme);
    const root = document.getElementById('page-root');
    if (root) root.setAttribute('data-theme', nextTheme);

    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
    } catch {
      // Ignore storage access restrictions
    }

    if (!prefersReduced) {
      fadeTimerRef.current = setTimeout(() => {
        document.documentElement.classList.remove('bi-theme-fading');
        setIsTransitioning(false);
        fadeTimerRef.current = null;
      }, TRANSITION_MS);
    }
  }, []);

  const triggerToggle = useCallback(() => {
    const next = themeRef.current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }, [applyTheme]);

  // Delegated [data-ink-toggle] click + optional keyboard T shortcut
  useEffect(() => {
    const onDocumentClick = (e) => {
      const toggleEl = e.target?.closest?.('[data-ink-toggle]');
      if (!toggleEl) return;
      e.preventDefault();
      triggerToggle();
    };

    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        triggerToggle();
      }
    };

    document.addEventListener('click', onDocumentClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('keydown', onKeyDown);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      document.documentElement.classList.remove('bi-theme-fading');
    };
  }, [triggerToggle]);

  return (
    <ThemeContext.Provider value={{ theme, isTransitioning, triggerToggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function InkThemeToggleButton({ className = '' }) {
  const { theme } = useInkEngine();
  const { isEs } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      data-ink-toggle="true"
      aria-pressed={isDark}
      aria-label={
        isEs
          ? isDark
            ? 'Cambiar a modo claro'
            : 'Cambiar a modo oscuro'
          : isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        isEs
          ? isDark
            ? 'Modo claro'
            : 'Modo oscuro'
          : isDark
          ? 'Light mode'
          : 'Dark mode'
      }
      className={`bi-ink-toggle-btn inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-200 cursor-pointer bg-[#F1F5F9] border-[#E2E8F0] text-[#102A43] hover:border-[#2563EB] hover:text-[#2563EB] ${className}`}
    >
      <Sun className="bi-ink-sun w-4 h-4 hidden" />
      <Moon className="bi-ink-moon w-4 h-4" />
    </button>
  );
}
