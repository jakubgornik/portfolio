import DownloadIcon from "../../components/svg/DownloadIcon";
import { useTranslation } from "react-i18next";

export const ButtonResume = () => {
  const { i18n } = useTranslation();

  const language = i18n.language.startsWith("pl") ? "PL" : "EN";
  return (
    <a
      className="sm:fixed sm:right-8"
      href={`/cv/CV - ${language}.pdf`}
      download
      aria-label={language === "PL" ? "Pobierz CV (PDF)" : "Download CV (PDF)"}
    >
      <span className="flex min-h-11 items-center gap-2 rounded-lg bg-yellowishWhite px-10 py-2 text-xs font-semibold text-darkerDark shadow-lg hover:bg-lightGray sm:min-h-0 sm:px-3 sm:py-3">
        CV <DownloadIcon />
      </span>
    </a>
  );
};
