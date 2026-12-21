import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "@/app/i18n/locales/en/translation.json";
import plTranslation from "@/app/i18n/locales/pl/translation.json";

export const resources = {
  en: {
    translation: enTranslation,
  },
  pl: {
    translation: plTranslation,
  },
};

export const languageDetector = new LanguageDetector();

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    // Hydrate in English without overwriting the visitor's saved language.
    lng: "en",
    detection: {
      caches: [],
      convertDetectedLanguage: (locale) => locale.split(/[-_]/)[0].toLowerCase(),
    },
    fallbackLng: "en",
    supportedLngs: ["en", "pl"],
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
