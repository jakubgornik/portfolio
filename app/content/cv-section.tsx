"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Container } from "../components/container";
import { SectionHeader } from "../components/section-header";
import { CvToolbar } from "../components/cv-toolbar";
import { useCvViewer } from "../hooks/use-cv-viewer";

const PAGE_WIDTH = 2263;
const PAGE_HEIGHT = 3200;
const fitWidth = `min(100cqw - 2rem, (100cqh - 2rem) * ${PAGE_WIDTH} / ${PAGE_HEIGHT})`;

export function CvSection() {
  const { t, i18n } = useTranslation("translation", {
    keyPrefix: "sections.cv",
  });
  const language = i18n.language.startsWith("pl") ? "pl" : "en";
  const { controls, viewportProps } = useCvViewer();
  const cursor = controls.canZoomOut
    ? "cursor-grab active:cursor-grabbing"
    : "";

  return (
    <Container>
      <section
        id="cv"
        tabIndex={-1}
        aria-label={t("title")}
        className="pt-20 outline-none md:pt-36"
      >
        <SectionHeader index="05" title={t("title")} />
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-dark text-yellowishWhite">
          <CvToolbar language={language} controls={controls} />
          <div
            {...viewportProps}
            role="region"
            aria-label={t("title")}
            tabIndex={0}
            className={`h-[clamp(200px,100svh_-_350px,min(132vw,800px))] select-none overflow-auto bg-black/20 outline-offset-[-3px] [container-type:size] ${cursor}`}
          >
            <div className="grid min-h-full w-max min-w-full place-items-center p-4">
              <Image
                src={`/cv/${language}.webp`}
                alt={`Jakub Górnik — CV (${language.toUpperCase()})`}
                width={PAGE_WIDTH}
                height={PAGE_HEIGHT}
                unoptimized
                draggable={false}
                className="h-auto max-w-none shadow-xl"
                style={{
                  width: `calc(${fitWidth} * ${controls.zoom / 100})`,
                }}
              />
            </div>
          </div>
          <p className="border-t border-white/10 px-4 py-4 text-xs text-lightGray sm:px-6 sm:text-sm">
            <span className="[@media(pointer:fine)]:hidden">{t("hint")}</span>
            <span className="hidden [@media(pointer:fine)]:inline">
              {t("wheelHint")}
            </span>
          </p>
        </div>
      </section>
    </Container>
  );
}
