"use client";
import { useTranslation } from "@/context/TranslationContext";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function LanguageSwitcher() {
  const router = useRouter();
  const {changeLanguage, lang: savedLanguage} = useTranslation();
  const { pathname, asPath, query, locale } = router;

  const handleLanguageChange = (lang) => {
    if(lang == savedLanguage) return;
    changeLanguage(lang);
    router.push({ pathname, query }, asPath, { locale: lang })
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedLang = localStorage.getItem("lang");
      if (storedLang && storedLang !== locale) {
        router.push({ pathname, query }, asPath, { locale: storedLang });
      }
    }
  }, []);

  return (
    <div className="flex items-center gap-1">
      {["en", "ar"].map((lang) => (
        <button
          key={lang}
          onClick={() => handleLanguageChange(lang)}
          className={`px-2 py-1 rounded-md border text-xs font-medium transition-colors duration-200
            ${
              lang === locale
                ? "border-blue-500 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
