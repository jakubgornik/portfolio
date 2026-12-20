import Image from "next/image";
import Link from "next/link";
import GithubSecondaryIcon from "./svg/GithubSecondaryIcon";
import LinkIcon from "./svg/LinkIcon";
import { useRef } from "react";
import { surfaceLight } from "../utils/surface-light";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { StaticImageData } from "next/image";
import { useStackedCard, type CardStack } from "../hooks/use-card-stack";
import TechnologyCard from "./technology-card";

interface ProjectPresentationProps {
  stack: CardStack;
  position: MotionValue<number>;
  index: number;
  technologies?: string[];
  description?: string[];
  githubUrl: string;
  siteUrl: string;
  img: StaticImageData;
  summary: string;
  demoLabel: string;
  alt: string;
}

export const ProjectPresentation = ({
  stack,
  position,
  index,
  technologies,
  description,
  githubUrl,
  siteUrl,
  img,
  summary,
  demoLabel,
  alt,
}: ProjectPresentationProps) => {
  const { stickyStyle, transformStyle, opacity } = useStackedCard(stack, index);
  const card = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: card,
    offset: ["start end", "center 62%"],
  });
  const angle = useTransform(() => {
    const horizontal = position.get();
    const entry = 1 - scrollYProgress.get();
    // The first slide enters vertically before the gallery starts moving sideways.
    const distance =
      horizontal < 0 || (index === 0 && horizontal === 0)
        ? entry
        : index - horizontal;
    return Math.max(-1, Math.min(1, distance)) * 24;
  });

  return (
    <>
      <li
        ref={card}
        {...surfaceLight}
        data-project-index={index}
        className="projects-card hidden grid-cols-6 md:grid"
      >
        <motion.div
          className="project-scene col-[1/5] row-[1/2] self-center"
          style={{ rotateY: angle, transformPerspective: 1100 }}
        >
          <div className="project-browser">
            <div className="browser-bar" aria-hidden="true">
              <span>{new URL(siteUrl).hostname}</span>
            </div>
            <Image src={img} alt={alt} className="projects-preview" />
          </div>
        </motion.div>
        <div className="projects-details relative z-10 col-[3/-1] row-[1/2] min-w-0 pt-8">
          <div className="projects-copy flex flex-col rounded-[3px] bg-dark p-3 shadow-lg xl:p-6">
            <h3 className="projects-title text-[22px] text-lightGray xl:text-[26px]">
              {description?.[0]}
            </h3>
            <span className="projects-subtitle text-[18px] text-yellowishWhite xl:text-[22px]">
              {description?.[1]}
            </span>
            <div className="projects-description mt-1 text-[14px] text-yellowishWhite xl:text-[16px]">
              {description?.[2]}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <ul className="flex flex-wrap justify-end gap-2 pt-3 text-[14px]">
              {technologies?.map((title, index) => (
                <TechnologyCard
                  key={index}
                  index={index}
                  title={title}
                  variant="project"
                />
              ))}
            </ul>
            <div className="flex justify-end gap-2">
              <Link target="_blank" href={githubUrl}>
                <GithubSecondaryIcon />
              </Link>
              <Link target="_blank" href={siteUrl}>
                <LinkIcon />
              </Link>
            </div>
          </div>
        </div>
      </li>
      <li className="motion-safe:sticky md:hidden" style={stickyStyle}>
        <motion.div
          className="mobile-project flex h-full flex-col"
          style={transformStyle}
        >
          <Image
            src={img}
            alt={alt}
            sizes="(max-width: 639px) calc(100vw - 40px), 640px"
            className="h-auto w-full"
          />
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-[22px] font-bold text-lightGray xl:text-[26px]">
              {description?.[0]}
            </h3>
            <span className="text-[18px] font-medium text-yellowishWhite xl:text-[22px]">
              {description?.[1]}
            </span>
            <div className="mt-2 leading-relaxed text-yellowishWhite/90">
              {summary}
            </div>
            <div className="mt-auto flex flex-col gap-4 pt-4">
              <ul className="flex flex-wrap gap-2 text-[14px]">
                {technologies?.map((title, index) => (
                  <TechnologyCard
                    key={index}
                    index={index}
                    title={title}
                    variant="project"
                  />
                ))}
              </ul>
              <div className="flex gap-5 border-t border-white/10 pt-2 text-lightGray [&_svg]:size-6">
                <Link
                  target="_blank"
                  href={githubUrl}
                  className="flex min-h-11 items-center gap-2 text-sm font-medium"
                >
                  <GithubSecondaryIcon /> GitHub
                </Link>
                <Link
                  target="_blank"
                  href={siteUrl}
                  className="flex min-h-11 items-center gap-2 text-sm font-medium"
                >
                  <LinkIcon /> {demoLabel}
                </Link>
              </div>
            </div>
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black"
            style={{ opacity }}
          />
        </motion.div>
      </li>
    </>
  );
};
