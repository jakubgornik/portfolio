"use client";

import { navigationLinks } from "@/app/utils/data";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import GithubIcon from "../components/svg/GithubIcon";
import LinkedinIcon from "../components/svg/LinkedinIcon";
import { LanguageSwitcher } from "./ui/language-switcher";
import { ButtonResume } from "./ui/resume-button";
import { HamburgerMenu } from "./ui/hamburger-menu";
import { useTranslation } from "react-i18next";
import { NavigationItem } from "../components/navigation-item";

export const Navigation = () => {
  const [isMobileMenuActive, setIsMobileMenuActive] = useState(false);
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.navigation",
  });

  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const pendingSection = useRef<string | null>(null);
  const closeMenu = () => {
    setIsMobileMenuActive(false);
    document.getElementById("hamburger-menu")?.focus({ preventScroll: true });
  };

  const navigateAfterClose = (event: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (reduced) return;
    event.preventDefault();
    pendingSection.current = event.currentTarget.hash;
  };

  useEffect(() => {
    const main = document.querySelector("main");
    if (!isMobileMenuActive) {
      const hash = pendingSection.current;
      if (!hash) return;
      pendingSection.current = null;
      // Anchor positions depend on the page transform, not the drawer position.
      const transitions =
        main?.getAnimations().map((animation) => animation.finished) ?? [];
      let cancelled = false;
      Promise.allSettled(transitions).then(() => {
        if (!cancelled) window.location.hash = hash;
      });
      return () => {
        cancelled = true;
      };
    }
    const mobile = window.matchMedia("(max-width: 639px)");
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (main) {
      // Scale around the visible part of the page, even deep into the portfolio.
      const center = window.innerHeight / 2 - main.getBoundingClientRect().top;
      main.style.setProperty("--menu-origin", center + "px");
      main.inert = true;
    }
    const onResize = () => setIsMobileMenuActive(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    mobile.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      mobile.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      if (main) main.inert = false;
    };
  }, [isMobileMenuActive]);

  return (
    <>
      <nav className="fixed z-[999] mt-8 hidden w-full items-center justify-center font-semibold sm:flex">
        <LanguageSwitcher />
        <ul className="flex h-12 items-center justify-around rounded-xl bg-dark/60 px-2 text-[14px] shadow-lg backdrop-blur-lg lg:h-16">
          {navigationLinks.map((el) => (
            <NavigationItem
              variant="desktop"
              key={el.id}
              navigationElement={el}
            />
          ))}
        </ul>
        <ButtonResume />
      </nav>
      <nav className="fixed inset-x-0 top-0 z-[999] sm:hidden">
        <div className="relative z-10 flex h-16 items-center gap-4 border-b border-dark bg-lighterdark px-5">
          <a
            href="#home"
            onClick={isMobileMenuActive ? navigateAfterClose : undefined}
            className="mr-auto text-2xl font-bold text-yellowishWhite"
          >
            {t("logo")}
          </a>
          <LanguageSwitcher />
          <HamburgerMenu
            open={isMobileMenuActive}
            onToggle={() => setIsMobileMenuActive(!isMobileMenuActive)}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-lightGray"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
        <div
          className="mobile-menu"
          data-open={isMobileMenuActive}
          aria-hidden={!isMobileMenuActive}
          ref={(element) => {
            if (element) element.inert = !isMobileMenuActive;
          }}
        >
          <div
            onClick={closeMenu}
            className="mobile-backdrop fixed inset-0 bg-black/90 backdrop-blur-sm"
          />
          <div
            id="aside-menu"
            data-lenis-prevent
            className="fixed bottom-0 right-0 top-16 w-[83%] max-w-sm overflow-y-auto overscroll-contain border-l border-white/10 bg-lighterdark px-6 py-6 shadow-2xl"
          >
            <motion.ul
              initial={false}
              animate={isMobileMenuActive ? "open" : "closed"}
              variants={{
                open: {
                  transition: {
                    staggerChildren: reduced ? 0 : 0.035,
                    delayChildren: reduced ? 0 : 0.08,
                  },
                },
                closed: {
                  transition: {
                    staggerChildren: reduced ? 0 : 0.018,
                    staggerDirection: -1,
                  },
                },
              }}
            >
              {navigationLinks.map((el, index) => (
                <NavigationItem
                  variant="mobile"
                  key={el.id}
                  navigationElement={el}
                  index={index}
                  closeMobileMenu={navigateAfterClose}
                />
              ))}
            </motion.ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <ButtonResume />
              <div className="flex [&_a]:grid [&_a]:size-11 [&_a]:place-items-center">
                <GithubIcon />
                <LinkedinIcon />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
