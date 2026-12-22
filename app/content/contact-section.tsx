"use client";

import type { MouseEvent } from "react";
import { Container } from "@/app/components/container";
import { useLenis } from "lenis/react";
import { ButtonContact } from "./ui/contact-button";
import { useTranslation } from "react-i18next";
import { useSectionInView } from "../hooks/use-section-in-view";
import { SectionName } from "../utils/data";
import { HeadlineReveal, SectionHeader } from "../components/section-header";
import { WaveBackground } from "../components/wave-background";

export const ContactSection = () => {
  const lenis = useLenis();
  const { ref, inView } = useSectionInView(SectionName.Contact);
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.contact",
  });

  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    const isModifiedClick =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

    if (!lenis || isModifiedClick) return;

    event.preventDefault();
    lenis.scrollTo(0, {
      immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      onComplete: () =>
        document.getElementById("home")?.focus({ preventScroll: true }),
    });
  };

  return (
    <>
      <div id="contact" ref={ref} className="h-px" />
      <footer className="contact-footer">
        <WaveBackground visible={inView} />
        <Container>
          <div className="relative flex min-h-[min(44svh,32rem)] flex-col items-start justify-center pb-10 pt-14 md:py-16">
            <SectionHeader index="06" title={t("title")} />
            <p className="contact-call my-6 font-semibold text-yellowishWhite md:my-8">
              <HeadlineReveal>
                {t("lead")}
                <br />
                <span className="text-lightGray">{t("closing")}</span>
              </HeadlineReveal>
            </p>
            <ButtonContact />
          </div>
          <div className="relative flex items-center justify-between gap-2 border-t border-lightGray/20 py-3 text-xs text-lightGray sm:text-sm">
            <span>© {new Date().getFullYear()} Jakub Górnik</span>
            <a
              href="#home"
              onClick={handleBackToTop}
              className="group flex min-h-11 items-center gap-2 font-medium text-yellowishWhite hover:text-lightGray"
            >
              {t("backToTop")}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
              >
                <path d="M12 20V4m-7 7 7-7 7 7" />
              </svg>
            </a>
          </div>
        </Container>
      </footer>
    </>
  );
};
