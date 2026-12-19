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
import TechnologyCard from "./technology-card";

interface ProjectPresentationProps {
  position: MotionValue<number>;
  index: number;
  technologies?: string[];
  description?: string[];
  githubUrl: string;
  siteUrl: string;
  img: StaticImageData;
  alt: string;
}

export const ProjectPresentation = ({
  position,
  index,
  technologies,
  description,
  githubUrl,
  siteUrl,
  img,
  alt,
}: ProjectPresentationProps) => {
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
      <li className="mobile-project relative flex md:hidden">
        <Image
          src={img}
          alt={alt}
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
          className="rounded-[3px]"
        />
        <div className="relative z-10 flex w-full flex-col rounded-[3px] bg-dark/70 p-8 shadow-lg backdrop-blur-lg">
          <h3 className="text-[22px] font-bold text-lightGray xl:text-[26px]">
            {description?.[0]}
          </h3>
          <span className="text-[18px] font-medium text-yellowishWhite xl:text-[22px]">
            {description?.[1]}
          </span>
          <div className="mt-2 max-w-lg text-[14px] text-yellowishWhite/90 xl:text-[16px]">
            {description?.[2]}
          </div>
          <div className="flex flex-col gap-4 pt-4">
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
            <div className="flex gap-2 pt-2">
              <Link
                target="_blank"
                href={githubUrl}
                className="hover:opacity-80"
              >
                <GithubSecondaryIcon />
              </Link>
              <Link target="_blank" href={siteUrl} className="hover:opacity-80">
                <LinkIcon />
              </Link>
            </div>
          </div>
        </div>
      </li>
    </>
  );
};
