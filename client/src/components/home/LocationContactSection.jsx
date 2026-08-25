import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, Car, Train } from 'lucide-react';
import { CLINIC_INFO } from '../../utils/constants';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export const LocationContactSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Col: Location Details & Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
                Visit Our Center
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                Convenient Location in Indiranagar
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Centrally located with easy metro access, dedicated valet parking, and wheelchair accessibility.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Clinic Address</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{CLINIC_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">OPD & Diagnostics Hours</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{CLINIC_INFO.workingHours}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 text-xs font-semibold text-slate-700">
                  <Train className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>350m from Indiranagar Metro</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 text-xs font-semibold text-slate-700">
                  <Car className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Free Patient Valet Parking</span>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Indiranagar+Bengaluru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button variant="outline" size="md" icon={Navigation} className="w-full sm:w-auto">
                Get Driving Directions on Google Maps
              </Button>
            </a>
          </div>

          {/* Right Col: Google Map Embed */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 h-[380px] sm:h-[420px] bg-slate-100 relative">
              <iframe
                title="CARE CLINIC Indiranagar Map"
                src={CLINIC_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
