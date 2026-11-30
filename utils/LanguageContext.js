"use client";

import { createContext, useContext, useState, useEffect } from "react";
import translations from "./translations";
import { getBiDictionary } from "./i18n/biDictionary";

const LanguageContext = createContext();

export function LanguageProvider({ children, initialLang = "en" }) {
  const [language, setLanguage] = useState(initialLang === "es" ? "es" : "en");

  useEffect(() => {
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    if (path === "/es" || path.startsWith("/es/")) {
      setLanguage("es");
      document.documentElement.lang = "es";
      return;
    }
    if (path === "/en" || path.startsWith("/en/")) {
      setLanguage("en");
      document.documentElement.lang = "en";
      return;
    }
    const resolved = initialLang === "es" ? "es" : "en";
    setLanguage(resolved);
    document.documentElement.lang = resolved;
  }, [initialLang]);

  const switchLanguage = (lang) => {
    if (lang === "en" || lang === "es") {
      setLanguage(lang);
      localStorage.setItem("app-language", lang);
      document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = lang;
    }
  };

  const t = (key, company = null) => {
    const keys = key.split(".");
    let value = translations[language];

    if (company && keys[0] !== "company") {
      const companyKey = `company.${company}.${keys.join(".")}`;
      const companyValue = t(companyKey);
      if (companyValue !== companyKey) {
        return companyValue;
      }
    }

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  };

  const getCompanyText = (company, key) => {
    const companyKey = `company.${company}.${key}`;
    return t(companyKey);
  };

  const bi = getBiDictionary(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        isEs: language === "es",
        switchLanguage,
        t,
        getCompanyText,
        bi,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
