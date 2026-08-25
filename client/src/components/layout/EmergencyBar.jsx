import React from 'react';
import { PhoneCall, Clock, MapPin, ShieldCheck, MessageCircle, Mail } from 'lucide-react';
import { CLINIC_INFO } from '../../utils/constants';

export const EmergencyBar = () => {
  return (
    <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
        {/* Left: Location & Email */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span className="text-slate-300 font-medium">Indiranagar, Bengaluru</span>
          </div>
          <a
            href={`mailto:${CLINIC_INFO.email}`}
            className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-teal-300 transition border-l border-slate-700 pl-4"
          >
            <Mail className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>{CLINIC_INFO.email}</span>
          </a>
        </div>

        {/* Right: WhatsApp, Phone & Helpline */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          {/* WhatsApp Direct Chat */}
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-900/60 font-semibold transition"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp: {CLINIC_INFO.phone}</span>
          </a>

          {/* Emergency Helpline */}
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-bold tracking-wide transition"
          >
            <PhoneCall className="w-3.5 h-3.5 animate-pulse text-red-400" />
            <span>Helpline: {CLINIC_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
