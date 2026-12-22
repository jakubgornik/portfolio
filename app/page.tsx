import { PortfolioIntro } from "./components/portfolio-intro";
import { PortfolioSections } from "./content/portfolio-sections";
import { ContactSection } from "./content/contact-section";
import { SocialLinks } from "./content/ui/social-links";
import { Navigation } from "./content/navigation.tsx";
import { SmoothScroll } from "./content/smooth-scroll";

export default function Home() {
  return (
    <SmoothScroll>
      <PortfolioIntro />
      <Navigation />
      <main>
        <PortfolioSections />
        <ContactSection />
      </main>
      <SocialLinks />
    </SmoothScroll>
  );
}
