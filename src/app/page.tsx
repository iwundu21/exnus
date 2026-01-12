import { AboutSection } from "@/components/landing/about-section";
import { ArchitectureSection } from "@/components/landing/architecture-section";
import { ContributionSection } from "@/components/landing/contribution-section";
import { FaqSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { GovernanceSection } from "@/components/landing/governance-section";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { RewardsSection } from "@/components/landing/rewards-section";
import { RoadmapSection } from "@/components/landing/roadmap-section";
import { StakingSection } from "@/components/landing/staking-section";
import { TokenModelSection } from "@/components/landing/token-model-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ContributionSection />
        <GovernanceSection />
        <RewardsSection />
        <StakingSection />
        <TokenModelSection />
        <ArchitectureSection />
        <RoadmapSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
