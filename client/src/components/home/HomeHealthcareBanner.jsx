import React from 'react';
import {
  Home,
  HeartPulse,
  Truck,
  PhoneCall,
  Clock,
  CheckCircle2,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { CLINIC_INFO } from '../../utils/constants';

export const HomeHealthcareBanner = () => {
  return (
    <section className="py-14 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/50 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              <span>Doorstep Clinical Care Across Bengaluru</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Cannot Visit the Clinic? We Bring the Hospital to Your Home.
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Certified phlebotomists and registered nurses available for early morning blood tests, resting 12-lead ECG, senior citizen vitals check, wound dressings, and post-surgery rehabilitation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-teal-200">
              <div className="flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>60-Min Sample Pickup</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NABL Digital Reports</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Doctor Video Review</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-sm shadow-lg hover:shadow-emerald-500/20 transition text-center"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Book Home Visit on WhatsApp</span>
            </a>

            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition text-center"
            >
              <PhoneCall className="w-4 h-4 text-teal-400" />
              <span>Call Helpline ({CLINIC_INFO.phone})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
