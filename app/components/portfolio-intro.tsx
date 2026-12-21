"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { HeroSculpture } from "./hero-sculpture";

export function PortfolioIntro() {
  const [phase, setPhase] = useState<"opening" | "leaving" | "done">("opening");
  const { t } = useTranslation("translation", { keyPrefix: "sections.home" });

  useEffect(() => {
    if (phase === "done") return;
    if (
      location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(frame);
    }
    if (phase === "leaving") {
      const fallback = window.setTimeout(() => setPhase("done"), 1150);
      return () => clearTimeout(fallback);
    }
    const leave = () => setPhase("leaving");
    const timer = window.setTimeout(leave, 2350);
    window.addEventListener("keydown", leave);
    window.addEventListener("wheel", leave, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", leave);
      window.removeEventListener("wheel", leave);
    };
  }, [phase]);

  if (phase === "done") return null;
  return (
    <div
      aria-hidden="true"
      className="portfolio-intro fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-lighterdark text-center text-yellowishWhite"
      data-phase={phase}
      onPointerDown={() => setPhase("leaving")}
      onAnimationEnd={(event) => {
        if (event.animationName === "intro-exit") setPhase("done");
      }}
    >
      <div className="intro-content">
        <div className="intro-name">
          {(["Jakub", "Górnik"] as const).map((word) => (
            <div className="intro-word" key={word}>
              <HeroSculpture word={word} />
              <span>{word}</span>
            </div>
          ))}
        </div>
        <p className="intro-label">Portfolio</p>
        <p className="intro-role text-lightGray">{t("occupation")}</p>
      </div>
      <p className="intro-scroll flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-lightGray">
        <svg
          width="26"
          height="38"
          viewBox="0 0 26 38"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="1" y="1" width="24" height="36" rx="12" opacity="0.55" />
          <path d="M13 11v13m-5-5 5 5 5-5" strokeWidth="1.5" />
        </svg>
        {t("scrollToReveal")}
      </p>
    </div>
  );
}
