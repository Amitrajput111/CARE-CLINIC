import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, UserCheck } from 'lucide-react';
import { doctorService } from '../services/doctorService';
import { DoctorCard } from '../components/doctors/DoctorCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { SPECIALTIES } from '../utils/constants';

export const Doctors = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedSpecialty = searchParams.get('specialty') || 'All';
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const params = {};
        if (selectedSpecialty !== 'All') params.specialty = selectedSpecialty;
        if (searchQuery.trim()) params.search = searchQuery.trim();

        const res = await doctorService.getDoctors(params);
        setDoctors(res.doctors || []);
      } catch (err) {
        console.error('Failed to fetch doctors', err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchDoctors, 250);
    return () => clearTimeout(debounce);
  }, [selectedSpecialty, searchQuery]);

  const handleSpecialtyChange = (spec) => {
    const nextParams = new URLSearchParams(searchParams);
    if (spec === 'All') {
      nextParams.delete('specialty');
    } else {
      nextParams.set('specialty', spec);
    }
    setSearchParams(nextParams);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            Medical Faculty Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Consult Our Senior Specialists
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Choose from Bengaluru’s recognized clinicians across Cardiology, Pediatrics, Gynecology, Orthopedics, and more.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 shadow-xs"
            />
          </div>

          {/* Specialty Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            <button
              onClick={() => handleSpecialtyChange('All')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                selectedSpecialty === 'All'
                  ? 'bg-teal-800 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Specialties
            </button>
            {SPECIALTIES.map((spec) => (
              <button
                key={spec.id}
                onClick={() => handleSpecialtyChange(spec.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                  selectedSpecialty.toLowerCase() === spec.id.toLowerCase()
                    ? 'bg-teal-800 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {spec.name}
              </button>
            ))}
          </div>
        </div>

        {/* Doctors Grid */}
        {loading ? (
          <LoadingSpinner text="Searching clinical schedule..." />
        ) : doctors.length === 0 ? (
          <EmptyState
            icon={UserCheck}
            title="No Doctors Found"
            description="We could not find any doctor matching your current filter. Please try a broader search or reset your filter."
            actionText="Reset Filters"
            onAction={() => {
              setSearchQuery('');
              handleSpecialtyChange('All');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
