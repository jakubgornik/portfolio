"use client";

import { navigationLinks } from "@/app/utils/data";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  const mobileViewHandler = () => {
    setIsMobileMenuActive((prev) => !prev);
  };

  useEffect(() => {
    if (!isMobileMenuActive) return;
    const mobile = window.matchMedia("(max-width: 639px)");
    const previous = document.body.style.overflow;
    const syncScroll = () => {
      document.body.style.overflow = mobile.matches ? "hidden" : previous;
    };
    syncScroll();
    mobile.addEventListener("change", syncScroll);
    return () => {
      mobile.removeEventListener("change", syncScroll);
      document.body.style.overflow = previous;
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
      <nav className="fixed z-[999] flex w-full items-center justify-between border-b border-b-dark bg-lighterdark px-[2rem] py-5 shadow-lg backdrop-blur-lg sm:hidden sm:px-[2rem] md:px-[3rem] lg:px-[4rem]">
        <span className="cursor-pointer text-[28px] font-bold text-yellowishWhite hover:text-yellowishWhite/50">
          {t("logo")}
        </span>
        <div onClick={mobileViewHandler} className="cursor-pointer">
          <HamburgerMenu open={isMobileMenuActive} />
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuActive && (
          <motion.div
            key="aide-menu"
            id="aside-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ ease: "easeInOut", duration: 0.2 }}
            className="fixed right-0 top-0 z-[100] h-screen w-[55%] border-l border-l-dark bg-lighterdark shadow-lg backdrop-blur-lg sm:hidden"
          >
            <div className="flex h-full w-full flex-col items-center justify-center gap-12">
              <ul className="flex max-h-[250px] flex-col gap-4 overflow-y-auto">
                {navigationLinks.map((el, index) => (
                  <NavigationItem
                    variant="mobile"
                    key={el.id}
                    navigationElement={el}
                    index={index + 1}
                    closeMobileMenu={() => {
                      setIsMobileMenuActive((prev) => !prev);
                    }}
                  />
                ))}
              </ul>
              <div className="flex flex-col items-center gap-8">
                <ButtonResume />
                <LanguageSwitcher />
                <div className="flex items-center gap-4">
                  <GithubIcon />
                  <LinkedinIcon />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {isMobileMenuActive && (
        <motion.div
          key="overlay"
          id="overlay"
          onClick={mobileViewHandler}
          className="fixed left-0 top-0 z-[99] h-screen w-screen cursor-pointer bg-dark/80 backdrop-blur-sm sm:hidden"
        />
      )}
    </>
  );
};
