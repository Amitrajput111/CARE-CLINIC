import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck } from 'lucide-react';
import { doctorService } from '../../services/doctorService';
import { DoctorCard } from '../doctors/DoctorCard';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const FeaturedDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await doctorService.getDoctors({ featured: 'true' });
        setDoctors(res.doctors || []);
      } catch (err) {
        console.error('Failed to load featured doctors', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
              Meet Our Consultants
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Distinguished Medical Faculty
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Board-certified clinicians with decades of clinical excellence from premier medical institutes.
            </p>
          </div>
          <Link
            to="/doctors"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:text-teal-900 group"
          >
            <span>View all 15+ doctors</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching clinical faculty..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
