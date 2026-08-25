import React from 'react';
import { Clock, ShieldCheck, HeartHandshake, FileCheck2, Cpu, IndianRupee } from 'lucide-react';
import { Card } from '../common/Card';

export const WhyChooseUs = () => {
  const pillars = [
    {
      icon: Clock,
      title: 'Zero Waiting Time Commitment',
      description: 'Scheduled time-slot consultations ensure you see your doctor within 10 minutes of arrival without overcrowded waiting rooms.'
    },
    {
      icon: HeartHandshake,
      title: 'Compassionate & Ethical Care',
      description: 'No unnecessary prescriptions or redundant diagnostic tests. We practice strictly evidence-based, patient-first clinical medicine.'
    },
    {
      icon: Cpu,
      title: 'Advanced Digital Diagnostics',
      description: 'NABL-accredited high precision automated biochemistry, 12-lead digital ECG, and 4D ultrasound with reports in 4-12 hours.'
    },
    {
      icon: IndianRupee,
      title: '100% Transparent Pricing',
      description: 'Clear consultation and test pricing with zero hidden charges. Cashless insurance desk support for eligible daycare claims.'
    },
    {
      icon: FileCheck2,
      title: 'Digital Health Records',
      description: 'Instant WhatsApp and email delivery of prescriptions and diagnostic vouchers. Easily track your history anytime online.'
    },
    {
      icon: ShieldCheck,
      title: 'Stringent Infection Control',
      description: 'Hospital-grade sanitization protocols, UV-sterilized consultation suites, and dedicated clean air filtration across the clinic.'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            The CARE Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Why Bengaluru Families Choose CARE CLINIC
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            We are redefining outpatient healthcare with predictable schedules, honest medical guidance, and state-of-the-art infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-teal-300 transition duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-xs">
                <pillar.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
