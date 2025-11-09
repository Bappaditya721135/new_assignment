"use client";
import { createContext, useContext, useEffect, useState } from "react";

const TranslationContext = createContext();

export const TranslationProvider = ({ children }) => {
  const [lang, setLang] = useState("en");
  const [translations, setTranslations] = useState({});

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "en";
    setLang(savedLang);
  }, []);

  useEffect(() => {
    if (lang) {
      import(`../../public/locales/${lang}.json`)
        .then((module) => setTranslations(module.default || {}))
        .catch(() => setTranslations({}));

      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const changeLanguage = (language) => {
    if (lang !== language) {
      localStorage.setItem("lang", language);
      setLang(language);
    }
  };

  return (
    <TranslationContext.Provider value={{ lang, translations, changeLanguage }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => useContext(TranslationContext);
