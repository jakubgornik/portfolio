"use client";

import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const current = i18n.language.startsWith("pl") ? "pl" : "en";

  return (
    <div
      role="group"
      aria-label={current === "pl" ? "Język" : "Language"}
      className="relative flex h-12 items-center rounded-xl bg-dark/60 px-1 shadow-lg backdrop-blur-lg lg:h-16 lg:px-2"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-11 rounded-[5px] bg-lightGray transition-transform duration-300 motion-reduce:transition-none lg:inset-y-2 lg:left-2 ${current === "pl" ? "translate-x-full" : ""}`}
      />
      {(["en", "pl"] as const).map((lang) => (
        <button
          key={lang}
          lang={lang}
          aria-label={lang === "pl" ? "Polski" : "English"}
          aria-pressed={lang === current}
          onClick={() => i18n.changeLanguage(lang)}
          className="relative h-full w-11 text-yellowishWhite transition-colors hover:text-white aria-pressed:text-dark"
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
