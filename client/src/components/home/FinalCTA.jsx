import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../common/Button';
import { CLINIC_INFO } from '../../utils/constants';

export const FinalCTA = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-tr from-teal-950 via-teal-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-800/80 border border-teal-700/60 text-teal-200 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Priority Outpatient Slots Available Today</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Ready to Consult a Specialist Without the Wait?
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Book your consultation online in less than 60 seconds. Transparent fees, certified specialists, and caring staff.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link to="/book-appointment">
            <Button
              variant="primary"
              size="lg"
              icon={Calendar}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold border-none shadow-xl hover:shadow-emerald-500/20"
            >
              Book Doctor Consultation
            </Button>
          </Link>

          <a href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}>
            <Button
              variant="outline"
              size="lg"
              icon={PhoneCall}
              className="bg-slate-800/80 text-white border-slate-700 hover:bg-slate-800"
            >
              Call Front Desk: {CLINIC_INFO.phone}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
