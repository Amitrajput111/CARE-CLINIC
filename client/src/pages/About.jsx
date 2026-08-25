import React from 'react';
import { ShieldCheck, Heart, Users, Award, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { CLINIC_INFO } from '../utils/constants';

export const About = () => {
  return (
    <div className="py-12 bg-slate-50 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            About CARE CLINIC
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-display text-slate-900 tracking-tight">
            Setting the Benchmark for Ethical Outpatient Care in India
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Founded with a vision to eliminate unnecessary medical interventions and long hospital wait times, CARE CLINIC offers trusted multi-specialty care in a modern, patient-centric setting.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <Card className="p-8 space-y-3 border-t-4 border-t-teal-700">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-800">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Patient-First Philosophy</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every consultation is guided by strict medical ethics, empathy, and active listening. We prioritize patient wellbeing over commercial incentives.
            </p>
          </Card>

          <Card className="p-8 space-y-3 border-t-4 border-t-emerald-600">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-800">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Clinical Excellence</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our clinicians are distinguished alumni of top national institutions (AIIMS, CMC, JIPMER) who stay updated with international clinical guidelines.
            </p>
          </Card>

          <Card className="p-8 space-y-3 border-t-4 border-t-indigo-600">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-800">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Zero Wait Commitment</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              By enforcing computerized scheduling and disciplined OPD workflow, our average waiting time remains under 10 minutes.
            </p>
          </Card>
        </div>

        {/* Clinic Story */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Our Indiranagar Clinical Campus
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Spanning over 6,500 square feet in the heart of Indiranagar, Bengaluru, CARE CLINIC features 8 specialized OPD consultation suites, a fully automated NABL-accredited diagnostic laboratory, high-resolution 2D Echocardiography, digital radiography, and an on-site dispensary.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>NABH-aligned infection prevention & airflow sterilization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Paperless digital prescriptions & WhatsApp health records</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Wheelchair-accessible ramps and dedicated valet parking</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="CARE CLINIC interior"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
