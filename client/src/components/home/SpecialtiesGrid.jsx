import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Baby,
  Sparkles,
  Activity,
  Sun,
  Stethoscope,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { SPECIALTIES } from '../../utils/constants';
import { Card } from '../common/Card';

const iconMap = {
  HeartPulse,
  Baby,
  Sparkles,
  Activity,
  Sun,
  Stethoscope,
};

export const SpecialtiesGrid = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
              Clinical Departments
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Specialized Outpatient Departments
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Consult experienced specialists across vital medical departments with dedicated on-site diagnostic suites.
            </p>
          </div>
          <Link
            to="/doctors"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:text-teal-900 group"
          >
            <span>Explore all departments</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SPECIALTIES.map((spec) => {
            const Icon = iconMap[spec.icon] || Stethoscope;
            return (
              <Link
                key={spec.id}
                to={`/doctors?specialty=${spec.id}`}
                className="group focus:outline-none"
              >
                <Card
                  hoverEffect
                  className="h-full overflow-hidden border border-slate-200/90 shadow-soft group-hover:border-teal-400 group-hover:shadow-card transition-all duration-300 flex flex-col"
                >
                  {/* Specialty Image with smooth zoom on hover */}
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={spec.image}
                      alt={spec.name}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter contrast-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-teal-800/90 backdrop-blur-xs flex items-center justify-center text-emerald-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-sm text-white drop-shadow-xs">
                          {spec.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {spec.description}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-800">
                      <span className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {spec.doctorCount} Doctors Available
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform font-bold text-teal-900">
                        Book Slot &rarr;
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
