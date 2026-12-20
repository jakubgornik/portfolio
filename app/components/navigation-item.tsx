"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { SectionNames } from "../utils/data";
import { useTranslation } from "react-i18next";
import { useActiveSectionContext } from "../context/active-section-context";
import { useLenis } from "lenis/react";

export const NavigationItem = ({
  navigationElement,
  variant,
  index,
  closeMobileMenu,
}: {
  navigationElement: { name: SectionNames; id: string; tKey: string };
  variant: string;
  index?: number;
  closeMobileMenu?: React.MouseEventHandler<HTMLAnchorElement>;
}) => {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.navigation",
  });
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const label = t(`links.${navigationElement.tKey}`);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (variant === "desktop" && lenis) {
      e.preventDefault();
      lenis.scrollTo(navigationElement.id);
    }
    setActiveSection(navigationElement.name);
    setTimeOfLastClick(Date.now());

    closeMobileMenu?.(e);
  };

  return (
    <>
      {variant === "desktop" ? (
        <motion.li className="relative cursor-pointer">
          <Link
            href={navigationElement.id}
            onClick={handleScrollToSection}
            className={`${
              activeSection === navigationElement.name
                ? "text-dark"
                : "text-yellowishWhite "
            } px-2 py-4 lg:px-4 `}
          >
            {label}
            {navigationElement.name === activeSection && (
              <motion.span
                className="absolute inset-0 -bottom-2 -top-2 -z-10 rounded-[5px] bg-lightGray lg:-bottom-3 lg:-top-3"
                layoutId="activeSection"
                transition={{
                  type: "spring",
                  stiffness: 800,
                  damping: 40,
                }}
              />
            )}
          </Link>
        </motion.li>
      ) : (
        <motion.li
          variants={
            reduced
              ? undefined
              : {
                  closed: { opacity: 0, x: 12, transition: { duration: 0.15 } },
                  open: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.25, ease: "easeOut" },
                  },
                }
          }
          className="border-b border-white/10 text-yellowishWhite"
        >
          <Link
            className="flex min-h-14 items-center gap-4 text-xl"
            href={navigationElement.id}
            onClick={handleScrollToSection}
          >
            <span className="text-sm text-lightGray">0{index}.</span>
            {label}
          </Link>
        </motion.li>
      )}
    </>
  );
};
