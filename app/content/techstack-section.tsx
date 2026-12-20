"use client";

import { Container } from "@/app/components/container";
import {
  SectionName,
  technologyCategories,
  technologiesAndToolsGrouped,
  type TechnologyCategory,
} from "../utils/data";
import { AnimatePresence, motion } from "framer-motion";
import { Slider } from "@/app/content/ui/slider";
import { useTranslation } from "react-i18next";
import SectionDescription from "../components/section-description";
import { StackIcon } from "../components/stack-icon";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";
import { useSectionInView } from "../hooks/use-section-in-view";
import { HeadlineReveal, SectionHeader } from "../components/section-header";
import { TechnologyCategoryFilter } from "../components/technology-filter";
import { useState } from "react";

export const TechStackSection = () => {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.techStack",
  });
  const { ref } = useSectionInView(SectionName.TechStack);
  const [activeCategory, setActiveCategory] = useState<TechnologyCategory>(
    technologyCategories[0],
  );

  const reduced = usePrefersReducedMotion();
  const visibleTechnologies = technologiesAndToolsGrouped[activeCategory];

  return (
    <>
      <Container>
        <motion.div
          initial={{ opacity: 0.6 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          id="techstack"
          ref={ref}
          className="flex flex-col pt-20 md:items-end md:pt-52"
        >
          <div className="flex flex-col justify-start gap-3">
            <div className="md:self-end">
              <SectionHeader index={"02"} title={t("title")} />
            </div>
            <SectionDescription>
              {t("description.part1")}{" "}
              <span className="text-lightGray">
                {t("description.highlight1")}
              </span>{" "}
              {t("description.part2")}{" "}
              <span className="text-lightGray">
                {t("description.highlight2")}
              </span>{" "}
              {t("description.part3")}
            </SectionDescription>
          </div>
        </motion.div>

        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-6 pb-4 pt-10 md:pb-20 md:pt-36">
          <h3
            id="stack-title"
            className="text-[22px] text-yellowishWhite sm:text-[32px]"
          >
            <HeadlineReveal>{t("stackTitle")}</HeadlineReveal>
          </h3>
          <TechnologyCategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />
          <ul
            id="stack-grid"
            aria-labelledby="stack-title"
            className="relative mt-5 flex w-full flex-wrap justify-center gap-y-10 sm:mt-8 sm:gap-y-14"
          >
            <AnimatePresence mode="popLayout">
              {visibleTechnologies.map((title, index) => (
                <motion.li
                  key={title}
                  layout={reduced ? false : "position"}
                  transition={{
                    layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={
                    reduced
                      ? undefined
                      : { opacity: 0, transition: { duration: 0.14 } }
                  }
                  className="group w-1/2 mobile-lg:w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6"
                >
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduced ? 0 : 0.4,
                      delay: reduced ? 0 : (index % 6) * 0.035,
                    }}
                    className="flex flex-col items-center gap-3 px-1 text-center text-sm leading-tight text-yellowishWhite sm:text-base"
                  >
                    <StackIcon title={title} />
                    <span>{title}</span>
                  </motion.div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </Container>
      <Slider />
    </>
  );
};
