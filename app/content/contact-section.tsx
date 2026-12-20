"use client";

import { Container } from "@/app/components/container";
import { ButtonContact } from "./ui/contact-button";
import { useTranslation } from "react-i18next";
import { useSectionInView } from "../hooks/use-section-in-view";
import { SectionName } from "../utils/data";
import { HeadlineReveal, SectionHeader } from "../components/section-header";

export const ContactSection = () => {
  const { ref } = useSectionInView(SectionName.Contact);
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.contact",
  });

  return (
    <Container>
      <section id="contact" ref={ref} className="pb-24 pt-20 md:pb-36 md:pt-36">
        <SectionHeader index="05" title={t("title")} />
        <p className="contact-call my-6 font-semibold text-yellowishWhite md:my-8">
          <HeadlineReveal>
            {t("lead")}
            <br />
            <span className="text-lightGray">{t("closing")}</span>
          </HeadlineReveal>
        </p>
        <ButtonContact />
      </section>
    </Container>
  );
};
