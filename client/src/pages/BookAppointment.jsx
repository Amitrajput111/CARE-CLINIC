import React from 'react';
import { BookingWizard } from '../components/booking/BookingWizard';

export const BookAppointment = () => {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            Frictionless OPD Booking
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Book Doctor Consultation
          </h1>
          <p className="text-sm text-slate-600">
            Select your preferred specialist and choose an exact time slot. Guaranteed zero waiting line.
          </p>
        </div>

        {/* Wizard */}
        <BookingWizard />
      </div>
    </div>
  );
};
