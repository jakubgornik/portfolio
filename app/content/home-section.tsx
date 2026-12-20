"use client";

import { Fragment, type CSSProperties } from "react";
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
        ref={ref}
        aria-labelledby="hero-name"
        className="flex items-center pb-20 pt-32 md:pb-44 md:pt-64"
      >
        <div className="flex min-w-0 flex-col items-start">
          <p className="hero-greeting text-lightGray">{t("greeting")}</p>
          <h1
            id="hero-name"
            className="hero-name font-semibold leading-none text-yellowishWhite"
          >
            {t("fullName")
              .split(" ")
              .map((word, index) => (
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
          <p className="hero-role text-lightGray">{t("occupation")}</p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold md:hidden">
            <a
              href="#projects"
              className="flex min-h-12 items-center rounded-lg bg-yellowishWhite px-4 text-lighterdark"
            >
              {t("projects")}{" "}
              <span aria-hidden="true" className="ml-2">
                ↓
              </span>
            </a>
            <a
              href="#contact"
              className="flex min-h-12 items-center rounded-lg border border-lightGray/50 px-4 text-yellowishWhite"
            >
              {t("contact")}
            </a>
          </div>
        </div>
      </section>
    </Container>
  );
};
