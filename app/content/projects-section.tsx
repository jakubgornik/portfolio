"use client";

import { Container } from "@/app/components/container";
import { SectionName, projectsData } from "../utils/data";
import { useSectionInView } from "../hooks/use-section-in-view";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "../components/section-header";
import { ProjectPresentation } from "../components/project-presentation";
import { motion } from "framer-motion";
import { useCardStack } from "../hooks/use-card-stack";
import { useProjectScroll } from "../hooks/use-project-scroll";

export const ProjectsSection = () => {
  const { ref } = useSectionInView(SectionName.Projects);
  const {
    sectionRef,
    trackRef,
    height,
    x,
    handleProjectFocus,
    position,
    progress,
    activeProject,
    scrollToProject,
  } = useProjectScroll(projectsData.length);
  const stack = useCardStack(trackRef);
  const { t } = useTranslation("translation", {
    keyPrefix: "sections.projects",
  });

  return (
    <Container>
      <motion.div
        id="projects"
        ref={sectionRef}
        className="projects-section relative md:scroll-mt-28"
        style={{ height }}
      >
        <div ref={ref} className="projects-sticky">
          <div className="projects-heading flex w-full pb-4 pt-20 md:justify-end md:pb-12 md:pt-52">
            <SectionHeader index="04" title={t("title")} />
          </div>
          <div className="projects-viewport pt-3 md:pt-0">
            <motion.ul
              ref={trackRef}
              style={{ x }}
              className="projects-track relative grid scroll-mt-20 auto-rows-fr grid-cols-1 gap-10 md:flex md:flex-col md:gap-12 md:pt-3 lg:gap-24 xl:gap-32"
              onFocusCapture={handleProjectFocus}
            >
              {projectsData.map((project, index) => (
                <ProjectPresentation
                  key={project.id}
                  position={position}
                  stack={stack}
                  index={index}
                  img={project.img}
                  summary={t(`${project.tKey}.summary`)}
                  demoLabel={t("demo")}
                  alt={project.alt}
                  githubUrl={project.githubUrl}
                  siteUrl={project.siteUrl}
                  technologies={project.technologies}
                  description={[
                    t(`${project.tKey}.title`),
                    t(`${project.tKey}.subtitle`),
                    t(`${project.tKey}.description`),
                  ]}
                />
              ))}
            </motion.ul>
          </div>
          <div className="projects-controls hidden items-center gap-6 pb-8 pt-6 text-lightGray">
            <div
              aria-hidden="true"
              className="h-px flex-1 overflow-hidden bg-lightGray/20"
            >
              <motion.div
                className="h-full origin-left bg-lightGray"
                style={{ scaleX: progress }}
              />
            </div>
            <div className="flex gap-2">
              {projectsData.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={t("viewProject", {
                    project: t(`${project.tKey}.title`),
                  })}
                  aria-current={
                    activeProject === index ? "step" : undefined
                  }
                  onClick={() => scrollToProject(index)}
                  className={`rounded-full border px-4 py-2 text-sm tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lightGray ${
                    activeProject === index
                      ? "border-lightGray bg-lightGray text-dark"
                      : "border-lightGray/20 hover:border-lightGray hover:text-yellowishWhite"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Container>
  );
};
