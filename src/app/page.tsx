import { IconSprite } from "@/components/IconSprite";
import { SiteIndex } from "@/components/SiteIndex";
import { HeroIntro } from "@/components/HeroIntro";
import { ReelCorner, ReelStrip, ReelSwitch } from "@/components/ReelEntry";
import { FlowSection } from "@/components/flow/FlowSection";
import { BrandSection } from "@/components/BrandSection";
import { CaseStudies } from "@/components/CaseStudies";
import { LiveApps } from "@/components/LiveApps";
import { ToolkitSection } from "@/components/ToolkitSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { StoryMotion } from "@/components/StoryMotion";

// The story, in order. Reorder sections here.
export default function Home() {
  return (
    <>
      <IconSprite />
      <SiteIndex />
      <main id="top">
        <HeroIntro />
        <ReelStrip />
        <LiveApps />
        <CaseStudies />
        <FlowSection />
        <BrandSection />
        <ToolkitSection />
        <AboutSection />
        <ContactSection />
      </main>
      <ReelCorner />
      <ReelSwitch />
      <StoryMotion />
    </>
  );
}
