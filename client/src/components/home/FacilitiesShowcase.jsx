import React from 'react';
import { Card } from '../common/Card';

export const FacilitiesShowcase = () => {
  const facilities = [
    {
      title: 'Modern Consultation Suites',
      description: 'Sound-insulated, air-filtered consultation rooms designed for patient privacy and detailed examinations.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'NABL Diagnostic Pathology Lab',
      description: 'Fully automated biochemistry analyzers, chemiluminescence hormone testing, and calibrated hemogram counters.',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Digital Cardiac & Ultrasound Suite',
      description: 'High definition 2D Echocardiography, Computerized TMT stress test bench, and color Doppler scanning.',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Hygienic Waiting Lounge & Pharmacy',
      description: 'Comfortable waiting area with complimentary WiFi, clean drinking water, wheelchair ramp, and 100% stocked in-house pharmacy.',
      image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3.5 py-1 rounded-full border border-teal-200">
            Clinic Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Designed for Patient Safety & Comfort
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Our Indiranagar clinic combines soothing architectural spaces with cutting-edge medical equipment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac, idx) => (
            <Card key={idx} hoverEffect className="overflow-hidden flex flex-col">
              <img
                src={fac.image}
                alt={fac.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{fac.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{fac.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
