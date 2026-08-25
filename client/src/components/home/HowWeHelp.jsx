import React from 'react';
import {
  Clock,
  ShieldCheck,
  Microscope,
  IndianRupee,
  Home,
  Smartphone,
  CheckCircle2,
  HeartPulse,
  Award,
  Users
} from 'lucide-react';
import { Card } from '../common/Card';
import { HOW_WE_HELP } from '../../utils/constants';

const iconMap = {
  Clock,
  ShieldCheck,
  Microscope,
  IndianRupee,
  Home,
  Smartphone
};

export const HowWeHelp = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50 to-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
            What We Provide & How We Help
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            How CARE CLINIC Is Helping Families Get Better, Faster Care
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            We removed the chaos, long hospital queues, and opaque billing. Here is what we offer and why thousands of Bengaluru families trust us daily.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_WE_HELP.map((item, idx) => {
            const Icon = iconMap[item.icon] || HeartPulse;
            return (
              <Card
                key={idx}
                hoverEffect
                className="p-6 sm:p-7 border border-slate-200/90 shadow-soft flex flex-col justify-between group hover:border-teal-400 hover:shadow-card transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-teal-800 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
                      {item.stats}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-900 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Standard at CARE CLINIC</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Impact Bar */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-teal-950 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Real Healthcare Impact</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Over 35,000+ Consultations Delivered with 98.4% On-Time Precision
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              From early cardiac anomaly detection to preventive pediatric immunization and diabetic reversal programs, our team of board-certified consultants is available 6 days a week.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <div className="p-4 rounded-2xl bg-teal-900/60 border border-teal-700/50 text-center">
              <p className="text-2xl font-black text-emerald-300">₹700</p>
              <p className="text-xs text-slate-300 font-medium">Starting OPD Consultation Fee</p>
            </div>
            <div className="p-4 rounded-2xl bg-teal-900/60 border border-teal-700/50 text-center">
              <p className="text-2xl font-black text-emerald-300">4-12 Hrs</p>
              <p className="text-xs text-slate-300 font-medium">Digital Lab Turnaround</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
