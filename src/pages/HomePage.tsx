import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../sections/HeroSection';
import { MeetPulsarSection } from '../sections/MeetPulsarSection';
import { CapabilitiesSection } from '../sections/CapabilitiesSection';
import { ApplicationsSection } from '../sections/ApplicationsSection';
import { EcosystemSection } from '../sections/EcosystemSection';
import { ShowcaseBannerSection } from '../sections/ShowcaseBannerSection';
import { UpdatesSection } from '../sections/UpdatesSection';
import { JoinTeamSection } from '../sections/JoinTeamSection';
import { InTheNewsSection } from '../sections/InTheNewsSection';

export function HomePage() {
  useDocumentTitle(
    'Rigel NavLink — The New Standard in Satellite Navigation',
    'Upgrade virtually any existing GPS device with the next era of space infrastructure, unlocking centimeter-level certainty.'
  );

  return (
    <>
      <HeroSection />
      <MeetPulsarSection />
      <CapabilitiesSection />
      <ApplicationsSection />
      <EcosystemSection />
      <ShowcaseBannerSection />
      <UpdatesSection />
      <JoinTeamSection />
      <InTheNewsSection />
    </>
  );
}

