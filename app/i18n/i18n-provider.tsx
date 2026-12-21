"use client";
import { useEffect } from "react";
import i18n, { languageDetector } from "./index";

export default function I18nProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const syncLanguage = (language: string) => {
      document.documentElement.lang = language;
      languageDetector.cacheUserLanguage(language, ["localStorage"]);
    };

    i18n.on("languageChanged", syncLanguage);
    // Calling without a language runs browser detection after hydration.
    void i18n.changeLanguage();
    return () => {
      i18n.off("languageChanged", syncLanguage);
    };
  }, []);

  return <>{children}</>;
}
