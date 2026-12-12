import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../sections/HeroSection';
import { BuildingSection } from '../sections/BuildingSection';
import { ProblemSection } from '../sections/ProblemSection';
import { SolutionSection } from '../sections/SolutionSection';
import { RoadmapSection } from '../sections/RoadmapSection';
import { ProofSection } from '../sections/ProofSection';
import { ComparisonSection } from '../sections/ComparisonSection';
import { MarketSection } from '../sections/MarketSection';
import { RevenueSection } from '../sections/RevenueSection';
import { TeamSection } from '../sections/TeamSection';

export function HomePage() {
  useDocumentTitle(
    'Rigel NavLink — Faster Connectivity, Precise Navigation and Resilience',
    'One LEO constellation for backhaul, broadband and precise, resilient navigation — optical networking unified with centimeter-accurate PNT. Incubated at SINE, IIT Bombay.'
  );

  return (
    <>
      <HeroSection />
      <BuildingSection />
      <ProblemSection />
      <SolutionSection />
      <RoadmapSection />
      <ProofSection />
      <ComparisonSection />
      <MarketSection />
      <RevenueSection />
      <TeamSection />
    </>
  );
}
