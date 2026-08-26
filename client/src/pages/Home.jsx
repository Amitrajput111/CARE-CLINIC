import React from 'react';
import { Hero } from '../components/home/Hero';
import { QuickBookingBar } from '../components/home/QuickBookingBar';
import { TrustBadges } from '../components/home/TrustBadges';
import { SymptomChecker } from '../components/home/SymptomChecker';
import { HowWeHelp } from '../components/home/HowWeHelp';
import { SpecialtiesGrid } from '../components/home/SpecialtiesGrid';
import { FeaturedDoctors } from '../components/home/FeaturedDoctors';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { HomeHealthcareBanner } from '../components/home/HomeHealthcareBanner';
import { FacilitiesShowcase } from '../components/home/FacilitiesShowcase';
import { InsuranceSection } from '../components/home/InsuranceSection';
import { PatientTestimonials } from '../components/home/PatientTestimonials';
import { FAQAccordion } from '../components/home/FAQAccordion';
import { LocationContactSection } from '../components/home/LocationContactSection';
import { DeveloperShowcase } from '../components/home/DeveloperShowcase';
import { FinalCTA } from '../components/home/FinalCTA';

export const Home = () => {
  return (
    <div className="space-y-0">
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <QuickBookingBar />
      </div>
      <TrustBadges />
      <SymptomChecker />
      <HowWeHelp />
      <SpecialtiesGrid />
      <FeaturedDoctors />
      <WhyChooseUs />
      <HomeHealthcareBanner />
      <FacilitiesShowcase />
      <InsuranceSection />
      <PatientTestimonials />
      <FAQAccordion />
      <LocationContactSection />
      <DeveloperShowcase />
      <FinalCTA />
    </div>
  );
};
