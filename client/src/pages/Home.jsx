import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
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
      {/* 1. Dynamic Auto-Sliding Hero Carousel */}
      <HeroSlider />

      {/* 2. Quick OPD Booking Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
        <QuickBookingBar />
      </div>

      {/* 3. Key Trust Badges */}
      <TrustBadges />

      {/* 4. Interactive Symptom Checker */}
      <SymptomChecker />

      {/* 5. What We Provide & How We Help */}
      <HowWeHelp />

      {/* 6. Medical Specialties Grid */}
      <SpecialtiesGrid />

      {/* 7. Senior Specialist Faculty */}
      <FeaturedDoctors />

      {/* 8. The CARE Clinical Standard */}
      <WhyChooseUs />

      {/* 9. Doorstep Diagnostics & Home Healthcare */}
      <HomeHealthcareBanner />

      {/* 10. Digital Labs & Infrastructure */}
      <FacilitiesShowcase />

      {/* 11. Cashless TPAs & Insurance Partners */}
      <InsuranceSection />

      {/* 12. Verified Patient Testimonials & Review System */}
      <PatientTestimonials />

      {/* 13. FAQs */}
      <FAQAccordion />

      {/* 14. Location, Directions & Timings */}
      <LocationContactSection />

      {/* 15. Developer Spotlight - Amit Rajput */}
      <DeveloperShowcase />

      {/* 16. Final Conversion Call to Action */}
      <FinalCTA />
    </div>
  );
};
