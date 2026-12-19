"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { technologyCategories, type TechnologyCategory } from "../utils/data";

export function TechnologyCategoryFilter({
  active,
  onChange,
}: {
  active: TechnologyCategory;
  onChange: (value: TechnologyCategory) => void;
}) {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.techStack",
  });
  const reduced = useReducedMotion();
  return (
    <div
      role="group"
      aria-labelledby="stack-title"
      className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:gap-x-7 lg:gap-x-9"
    >
      {technologyCategories.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === active}
          aria-controls="stack-grid"
          onClick={() => onChange(option)}
          className="relative py-3 text-sm font-medium text-lightGray/75 hover:text-yellowishWhite focus-visible:outline-lightGray aria-pressed:text-yellowishWhite sm:text-base"
        >
          {t(`filters.${option}`)}
          {option === active && (
            <motion.span
              aria-hidden
              layoutId="stack-underline"
              transition={{
                duration: reduced ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-lightGray"
            />
          )}
        </button>
      ))}
    </div>
  );
}
