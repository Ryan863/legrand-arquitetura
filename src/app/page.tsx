import { Navbar } from "@/components/Navbar";
import { LandingMotionShell } from "@/components/LandingMotionShell";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProofAndLocationSection } from "@/components/ProofAndLocationSection";
import { ClosingFooter } from "@/components/ClosingFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LandingMotionShell>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <ProofAndLocationSection />
        <ClosingFooter />
      </LandingMotionShell>
      <FloatingWhatsApp />
    </>
  );
}
