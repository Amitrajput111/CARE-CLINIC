import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search, Stethoscope, ChevronRight } from 'lucide-react';
import { SPECIALTIES } from '../../utils/constants';
import { Button } from '../common/Button';

export const QuickBookingBar = () => {
  const [specialty, setSpecialty] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (specialty) query.set('specialty', specialty);
    if (date) query.set('date', date);
    navigate(`/book-appointment?${query.toString()}`);
  };

  // Get tomorrow as default min date
  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-elevated border border-slate-200/90 max-w-4xl mx-auto -mt-8 relative z-20">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
        {/* Specialty Selector */}
        <div className="relative">
          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
            Medical Specialty
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-teal-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 transition"
            >
              <option value="">Select Specialty / Department</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Selector */}
        <div className="relative">
          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
            Preferred Date
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-teal-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              min={minDate}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 transition"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2 md:pt-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full shadow-md font-bold"
            icon={ChevronRight}
            iconPosition="right"
          >
            Find Doctor & Book
          </Button>
        </div>
      </form>
    </div>
  );
};
