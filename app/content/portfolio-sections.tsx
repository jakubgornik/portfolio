import { HomeSection } from "./home-section";
import { AboutMeSection } from "./about-section";
import { TechStackSection } from "./techstack-section";
import { ExperienceSection } from "./experience-section";
import { ProjectsSection } from "./projects-section";
import { CvSection } from "./cv-section";

export function PortfolioSections() {
  return (
    <div className="relative z-10 bg-lighterdark pb-16 md:pb-24">
      <HomeSection />
      <AboutMeSection />
      <TechStackSection />
      <ExperienceSection />
      <ProjectsSection />
      <CvSection />
    </div>
  );
}
