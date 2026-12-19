"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import TechnologyCard from "../components/technology-card";
import { useTranslation } from "react-i18next";
import { experienceCards, SectionName } from "../utils/data";
import { cardVariants, fadeUpVariants } from "../utils/animationVariants";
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
  progress: MotionValue<number>;
  layout: { height: number; cardHeight: number; step: number };
  reducedMotion: boolean;
}

const ExperienceCardItem = ({
  card,
  index,
  progress,
  layout,
  reducedMotion,
}: ExperienceCardItemProps) => {
  // Start receding when the next card reaches this card's bottom edge,
  // and finish when it reaches the shared sticky position.
  const overlapStart =
    ((index + 1) * layout.step - layout.cardHeight) / layout.height;
  const overlapEnd = ((index + 1) * layout.step) / layout.height;
  const scale = useTransform(progress, [overlapStart, overlapEnd], [1, 0.96]);
  const tilt = useTransform(progress, [overlapStart, overlapEnd], [0, -8]);
  const dimming = useTransform(progress, [overlapStart, overlapEnd], [0, 0.22]);
  const canRecede = !reducedMotion && index < experienceCards.length - 1;

  return (
    <div
      className="sticky top-[100px] z-[var(--index)] lg:top-[120px]"
      style={{ "--index": index } as React.CSSProperties}
    >
      <motion.div
        style={{
          transformPerspective: 1200,
          rotateX: canRecede ? tilt : 0,
          scale: canRecede ? scale : 1,
          transformOrigin: "center top",
        }}
      >
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={cardVariants}
          style={{ backgroundColor: card.bg }}
          className="relative flex h-[540px] flex-col overflow-hidden rounded-xl border border-white/10 bg-dark shadow-2xl md:h-[600px] md:flex-row"
        >
          <div className="h-full w-full md:w-[55%] lg:w-1/2">
            <CardContent card={card} />
          </div>
          <div className="hidden h-full w-full border-t border-white/5 md:flex md:w-[45%] md:border-l md:border-t-0 lg:w-1/2">
            <TechStack card={card} />
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black"
            style={{ opacity: canRecede ? dimming : 0 }}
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
  const reducedMotion = useReducedMotion() === true;
  const [layout, setLayout] = useState({
    height: 1,
    cardHeight: 1,
    step: 1,
    stickyTop: 100,
  });
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: [`start ${layout.stickyTop}px`, `end ${layout.stickyTop}px`],
  });

  const timeline = useTransform(
    scrollYProgress,
    [0, Math.max(0.001, (layout.height - layout.cardHeight) / layout.height)],
    [0, 1],
  );

  const marker = useTransform(timeline, [0, 1], ["0%", "100%"]);
  useEffect(() => {
    const stack = stackRef.current;
    const firstCard = stack?.firstElementChild;
    if (!stack || !(firstCard instanceof HTMLElement)) return;

    const measure = () => {
      const cardHeight = firstCard.offsetHeight;
      const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
      setLayout({
        height: Math.max(1, stack.offsetHeight),
        cardHeight,
        step: cardHeight + gap,
        stickyTop: parseFloat(getComputedStyle(firstCard).top) || 0,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stack);
    observer.observe(firstCard);
    measure();

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-8 md:py-16" id="experience">
      <div className="mx-auto mb-8 max-w-7xl px-5 pt-28 md:mb-12 md:px-10 md:pt-52">
        <SectionHeader index="03" title={t("title")} />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[1px_minmax(0,1fr)] items-start gap-5 px-5 md:gap-10 md:px-10">
        <div
          aria-hidden="true"
          className="sticky top-[100px] h-[min(540px,65svh)] bg-lightGray/20 lg:top-[120px]"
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
        <div ref={stackRef} className="relative flex flex-col gap-6 md:gap-8">
          {experienceCards.map((card, index) => (
            <ExperienceCardItem
              key={card.id}
              card={card}
              index={index}
              progress={scrollYProgress}
              layout={layout}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
