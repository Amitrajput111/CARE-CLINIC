import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../../utils/constants';

export const FloatingWhatsApp = () => {
  return (
    <a
      href={CLINIC_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 group border-2 border-white/80 animate-bounce-subtle"
      aria-label="Chat with CARE CLINIC on WhatsApp"
      title="Instant WhatsApp Consultation & Booking"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-slate-950"></span>
      </span>
      <MessageCircle className="w-5 h-5 text-slate-950 fill-slate-950" />
      <span className="text-xs tracking-tight font-black hidden sm:inline-block">
        WhatsApp Us
      </span>
    </a>
  );
};
