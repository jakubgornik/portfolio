"use client";

import { Container } from "@/app/components/container";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SectionDescription from "../components/section-description";
import { useSectionInView } from "../hooks/use-section-in-view";
import { SectionName } from "../utils/data";
import { SectionHeader } from "../components/section-header";

export const AboutMeSection = () => {
  const { ref } = useSectionInView(SectionName.About);
  const { t } = useTranslation("translation", { keyPrefix: "sections.about" });

  return (
    <Container>
      <motion.div
        initial={{ opacity: 0.6 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="about"
        ref={ref}
        className="flex scroll-mt-20 flex-col gap-3 md:scroll-mt-0"
      >
        <SectionHeader index={"01"} title={t("title")} />
        <SectionDescription>
          {t("description1")}{" "}
          <span className="text-lightGray">{t("highlight1")}</span>
        </SectionDescription>
        <SectionDescription>
          {t("description2_part1")}{" "}
          <span className="text-lightGray">{t("highlight2")}</span>{" "}
          {t("description2_part2")}{" "}
          <span className="text-lightGray">{t("highlight3")}</span>{" "}
          {t("description2_part3")}
        </SectionDescription>
      </motion.div>
    </Container>
  );
};
