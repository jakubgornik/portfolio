import { useTranslation } from "react-i18next";
import type { CvControls } from "../hooks/use-cv-viewer";
import DownloadIcon from "./svg/DownloadIcon";

const zoomButtonStyles =
  "grid size-11 place-items-center rounded-lg text-xl hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent";

interface CvToolbarProps {
  language: string;
  controls: CvControls;
}

export function CvToolbar({ language, controls }: CvToolbarProps) {
  const pdf = `/cv/CV - ${language.toUpperCase()}.pdf`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-3 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-6">
      <span className="hidden text-sm font-medium lg:block">
        Jakub Górnik{" "}
        <span className="text-lightGray">/ CV · {language.toUpperCase()}</span>
      </span>
      <ZoomControls controls={controls} />
      <PdfActions pdf={pdf} />
    </div>
  );
}

function ZoomControls({ controls }: { controls: CvControls }) {
  const { t } = useTranslation("translation", { keyPrefix: "sections.cv" });
  return (
    <div className="basis-max flex grow items-center justify-evenly rounded-xl bg-lighterdark sm:grow-0">
      <button
        className={zoomButtonStyles}
        disabled={!controls.canZoomOut}
        aria-label={t("out")}
        onClick={controls.zoomOut}
      >
        -
      </button>
      <output className="w-14 text-center text-sm tabular-nums">
        {controls.zoom}%
      </output>
      <button
        className={zoomButtonStyles}
        disabled={!controls.canZoomIn}
        aria-label={t("in")}
        onClick={controls.zoomIn}
      >
        +
      </button>
      <button
        className={zoomButtonStyles}
        title={t("fit")}
        aria-label={t("fit")}
        onClick={controls.fitPage}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
        </svg>
      </button>
    </div>
  );
}

function PdfActions({ pdf }: { pdf: string }) {
  const { t } = useTranslation("translation", { keyPrefix: "sections.cv" });
  return (
    <div className="basis-max flex grow items-center gap-2 sm:grow-0 lg:justify-self-end">
      <a
        href={pdf}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 grow items-center justify-center gap-2 rounded-lg border border-lightGray/40 px-3 text-xs font-semibold hover:bg-white/10"
      >
        {t("open")}
        <svg
          aria-hidden="true"
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 13 13 3M4 3h9v9" />
        </svg>
      </a>
      <a
        href={pdf}
        download
        className="flex min-h-11 grow items-center justify-center gap-2 rounded-lg bg-yellowishWhite px-3 text-xs font-semibold text-darkerDark hover:bg-lightGray"
      >
        {t("download")}
        <DownloadIcon />
      </a>
    </div>
  );
}
