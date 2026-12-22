"use client";

import { useRef, useState } from "react";
import { motion, useTransform } from "framer-motion";
import TechnologyCard from "../components/technology-card";
import { useTranslation } from "react-i18next";
import { experienceCards, SectionName } from "../utils/data";
import { cardVariants, fadeUpVariants } from "../utils/animationVariants";
import {
  useCardStack,
  useStackedCard,
  type CardStack,
} from "../hooks/use-card-stack";
import { useSectionInView } from "../hooks/use-section-in-view";
import { HeadlineReveal, SectionHeader } from "../components/section-header";

export interface CardData {
  id: number;
  company: string;
  tKey: string;
  roleKey: string;
  tech: string[];
  bg: string;
}

interface CardProp {
  card: CardData;
}

const MobileExperience = ({ card }: CardProp) => {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.experience",
  });
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="flex scroll-mt-20 flex-col p-5 text-yellowishWhite md:hidden">
      <p className="text-sm text-lightGray">{t(`${card.tKey}.timeRange`)}</p>
      <h3 className="mt-2 text-2xl font-semibold">{card.company}</h3>
      <p className="text-sm font-medium uppercase tracking-wider text-lightGray">
        {t(card.roleKey)}
      </p>
      <div id={`job-${card.id}`} className="mt-3 leading-relaxed">
        {(["summary", "description"] as const).map((part) => (
          <div
            key={part}
            aria-hidden={expanded !== (part === "description")}
            className="experience-copy"
          >
            <p className="min-h-0 overflow-hidden">
              {t(`${card.tKey}.${part}`)}
            </p>
          </div>
        ))}
      </div>
      <button
        className="mt-1 flex min-h-11 items-center gap-2 font-medium text-lightGray"
        aria-expanded={expanded}
        aria-controls={`job-${card.id}`}
        onClick={(event) => {
          const article = event.currentTarget.closest("article");
          if (expanded && article && article.getBoundingClientRect().top < 64) {
            article.scrollIntoView({ block: "start", behavior: "instant" });
          }
          setExpanded(!expanded);
        }}
      >
        {t(expanded ? "less" : "more")}{" "}
        <span
          aria-hidden="true"
          className="relative grid size-3 place-items-center"
        >
          <span className="h-0.5 w-3 bg-current" />
          <span
            className={`absolute h-0.5 w-3 bg-current motion-safe:transition-transform motion-safe:duration-300 ${expanded ? "rotate-0" : "rotate-90"}`}
          />
        </span>
      </button>
    </article>
  );
};

const CardContent = ({ card }: CardProp) => {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.experience",
  });

  return (
    <div className="custom-scrollbar flex h-full flex-col justify-center overflow-y-auto px-6 py-8 md:px-8 lg:px-14 lg:py-10">
      <motion.p
        variants={fadeUpVariants}
        className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellowishWhite lg:text-sm"
      >
        {t(`${card.tKey}.timeRange`)}
      </motion.p>
      <h3 className="mb-2 text-3xl font-bold text-yellowishWhite md:text-4xl lg:text-5xl">
        <HeadlineReveal>{card.company}</HeadlineReveal>
      </h3>
      <motion.p
        variants={fadeUpVariants}
        className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-lightGray lg:text-base"
      >
        {t(card.roleKey)}
      </motion.p>
      <motion.p
        variants={fadeUpVariants}
        className="max-w-xl text-sm text-yellowishWhite sm:text-base"
      >
        {t(`${card.tKey}.description`)}
      </motion.p>
    </div>
  );
};

const TechStack = ({ card }: CardProp) => {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.experience",
  });

  return (
    <div className="custom-scrollbar flex h-full flex-col items-start justify-center overflow-y-auto px-5 py-6 md:px-8 md:py-8 lg:px-14 lg:py-12">
      <div className="w-full">
        <motion.p
          variants={fadeUpVariants}
          className="mb-3 font-semibold uppercase tracking-[0.2em] text-lightGray"
        >
          <HeadlineReveal>{t("techStack")}</HeadlineReveal>
        </motion.p>

        <div className="flex flex-wrap gap-2">
          {card.tech.map((tech, index) => (
            <TechnologyCard
              key={tech}
              index={index}
              title={tech}
              variant="project"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface ExperienceCardItemProps extends CardProp {
  index: number;
  stack: CardStack;
}

const ExperienceCardItem = ({
  card,
  index,
  stack,
}: ExperienceCardItemProps) => {
  const { reducedMotion } = stack;
  const { stickyStyle, transformStyle, opacity } = useStackedCard(stack, index);
  return (
    <div
      className="sticky motion-reduce:max-md:static md:!top-[100px] lg:!top-[120px]"
      style={stickyStyle}
    >
      <motion.div style={transformStyle}>
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? "visible" : undefined}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={cardVariants}
          style={{ backgroundColor: card.bg }}
          className="relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-dark shadow-2xl md:h-[600px] md:flex-row"
        >
          <MobileExperience card={card} />
          <div className="hidden h-full w-full md:block md:w-[55%] lg:w-1/2">
            <CardContent card={card} />
          </div>
          <div className="hidden h-full w-full border-t border-white/5 md:flex md:w-[45%] md:border-l md:border-t-0 lg:w-1/2">
            <TechStack card={card} />
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black"
            style={{ opacity }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export const ExperienceSection = () => {
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.experience",
  });
  // The stacked cards can span more than three viewport heights.
  const { ref } = useSectionInView(SectionName.Experience, 0.15);
  const stackRef = useRef<HTMLDivElement>(null);

  const stack = useCardStack(stackRef);
  const { layout, progress: scrollYProgress, reducedMotion } = stack;
  const timeline = useTransform(
    scrollYProgress,
    [
      0,
      Math.max(
        0.001,
        (layout.height - (layout.heights.at(-1) ?? 1)) / layout.height,
      ),
    ],
    [0, 1],
  );

  const marker = useTransform(timeline, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="relative md:py-16" id="experience">
      <div className="mx-auto mb-6 max-w-7xl px-5 pt-20 md:mb-12 md:px-10 md:pt-52">
        <SectionHeader index="03" title={t("title")} />
      </div>
      <div className="mx-auto max-w-7xl grid-cols-[1px_minmax(0,1fr)] items-start px-5 md:grid md:gap-10 md:px-10">
        <div
          aria-hidden="true"
          className="sticky top-[100px] hidden h-[min(540px,65svh)] bg-lightGray/20 md:block lg:top-[120px]"
        >
          <motion.div
            className="h-full origin-top bg-lightGray"
            style={{ scaleY: reducedMotion ? 1 : timeline }}
          />
          {experienceCards.map((card, index) => (
            <span
              key={card.id}
              className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-lightGray bg-lighterdark"
              style={{
                top: (index / (experienceCards.length - 1)) * 100 + "%",
              }}
            />
          ))}
          <motion.span
            className="absolute left-0"
            style={{ top: reducedMotion ? "100%" : marker }}
          >
            <span className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellowishWhite" />
          </motion.span>
        </div>
        <div
          ref={stackRef}
          className="relative flex scroll-mt-20 flex-col gap-6 md:scroll-mt-[100px] md:gap-8 lg:scroll-mt-[120px]"
        >
          {experienceCards.map((card, index) => (
            <ExperienceCardItem
              key={card.id}
              card={card}
              index={index}
              stack={stack}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
