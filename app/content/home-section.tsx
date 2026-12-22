"use client";

import { Fragment, type CSSProperties, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { useTranslation } from "react-i18next";
import { useSectionInView } from "../hooks/use-section-in-view";
import { SectionName } from "../utils/data";
import { Container } from "@/app/components/container";

export const HomeSection = () => {
  const { ref } = useSectionInView(SectionName.Home);
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.home",
  });

  return (
    <Container>
      <section
        id="home"
        tabIndex={-1}
        ref={ref}
        aria-labelledby="hero-name"
        className="flex items-center pb-20 pt-32 md:pb-44 md:pt-64"
      >
        <div className="flex min-w-0 flex-col items-start">
          <p className="hero-greeting text-lightGray">{t("greeting")}</p>
          <HeroName fullName={t("fullName")} />
          <p className="hero-role text-lightGray">{t("occupation")}</p>
          <CvInvitation />
        </div>
      </section>
    </Container>
  );
};

function HeroName({ fullName }: { fullName: string }) {
  return (
    <h1
      id="hero-name"
      className="hero-name font-semibold leading-none text-yellowishWhite"
    >
      {fullName.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <span className="hero-name-mask">
            <span
              className="hero-name-word"
              style={{ "--word-index": index } as CSSProperties}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

function CvInvitation() {
  const lenis = useLenis();
  const { t } = useTranslation("translation", { keyPrefix: "sections.home" });

  const handleViewCv = (event: MouseEvent<HTMLAnchorElement>) => {
    const isModifiedClick =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!lenis || isModifiedClick || prefersReducedMotion) return;

    event.preventDefault();
    lenis.scrollTo("#cv", {
      onComplete: () =>
        document.getElementById("cv")?.focus({ preventScroll: true }),
    });
  };

  return (
    <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5 md:mt-10">
      <p className="text-base text-yellowishWhite md:text-lg">
        {t("cvQuestion")}
      </p>
      <a
        href="#cv"
        onClick={handleViewCv}
        className="group inline-flex min-h-12 items-center gap-4 rounded-lg bg-yellowishWhite px-5 text-sm font-semibold text-lighterdark transition-colors hover:bg-lightGray focus-visible:outline-offset-4"
      >
        {t("viewCv")}
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
        >
          <path d="M12 4v16m-7-7 7 7 7-7" />
        </svg>
      </a>
    </div>
  );
}
