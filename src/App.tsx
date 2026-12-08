/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import BentoFocus from './components/BentoFocus';
import Portfolio from './components/Portfolio';
import PrivateLending from './components/PrivateLending';
import LendingApplication, { type LendingRequestType } from './components/LendingApplication';
import Advisory from './components/Advisory';
import Ethos from './components/Ethos';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import useSectionRouting from './useSectionRouting';

export default function App() {
  // Real URLs (/projects, /private-lending, …) over a single scrolling page.
  const { activeSectionId, navigate, navigateToSection } = useSectionRouting();

  // Preselects the matching option when a visitor arrives from a sector CTA.
  const [selectedOpportunityType, setSelectedOpportunityType] = useState<string | null>(null);
  const [lendingRequestType, setLendingRequestType] = useState<LendingRequestType | null>(null);

  const goToContact = useCallback(
    (opportunityType?: string) => {
      if (opportunityType) setSelectedOpportunityType(opportunityType);
      navigateToSection('contact');
    },
    [navigateToSection],
  );

  const goToLendingApplication = useCallback(
    (requestType: LendingRequestType) => {
      setLendingRequestType(requestType);
      navigateToSection('apply');
    },
    [navigateToSection],
  );

  /**
   * Private lending CTAs go to the application form; every other sector CTA
   * goes to the general contact form with its type preselected.
   */
  const handleSectorCta = useCallback(
    (opportunityType: string) => {
      if (opportunityType === 'Private Lending') {
        goToLendingApplication('borrow');
        return;
      }
      goToContact(opportunityType);
    },
    [goToContact, goToLendingApplication],
  );

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1b1b1b] font-sans antialiased overflow-x-hidden selection:bg-black selection:text-white">
      <Header
        activeSectionId={activeSectionId}
        onNavigate={navigate}
        onPartnerClick={() => goToContact()}
      />

      <main>
        <Hero
          onContactClick={(type) => (type ? handleSectorCta(type) : goToContact())}
          onViewProjects={() => navigate('/projects')}
        />

        {/* The four verticals — what we do, front and centre */}
        <BentoFocus onSelectOpportunityType={handleSectorCta} />

        <About />

        {/* Real estate projects, then MSP / AI / startup investments */}
        <Portfolio
          onPartnerClick={() => goToContact('Real Estate')}
          onSelectOpportunityType={handleSectorCta}
        />

        {/* Private lending: indicative terms, then the application */}
        <PrivateLending onApply={goToLendingApplication} />
        <LendingApplication
          requestType={lendingRequestType}
          onClearRequestType={() => setLendingRequestType(null)}
        />

        {/* Mentoring & consulting for businesses and startups */}
        <Advisory onEnquire={() => goToContact('Advisory/Consulting')} />

        <Ethos />

        <ContactForm
          selectedType={selectedOpportunityType}
          onClearType={() => setSelectedOpportunityType(null)}
        />
      </main>

      <Footer onContactClick={() => goToContact()} onNavigate={navigate} />
    </div>
  );
}
