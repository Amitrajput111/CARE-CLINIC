import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Stethoscope,
  HeartPulse,
  Baby,
  Sparkles,
  Activity,
  Sun,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  Check
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

const SYMPTOM_DATA = [
  {
    id: 'chest-pain',
    label: 'Chest pain, palpitations or breathlessness',
    department: 'Cardiology',
    doctor: 'Dr. Arjun Rampal Varma',
    recommendedPackage: 'Senior Citizen Cardiac & Wellness Package',
    icon: HeartPulse,
    severity: 'Urgent'
  },
  {
    id: 'child-fever',
    label: 'Child fever, cough, growth or vaccine queries',
    department: 'Pediatrics',
    doctor: 'Dr. Sunita Deshmukh',
    recommendedPackage: 'Child Immunization & Growth Assessment',
    icon: Baby,
    severity: 'High'
  },
  {
    id: 'women-pcos',
    label: 'Irregular cycles, pregnancy care, PCOS or pelvic pain',
    department: 'Gynecology',
    doctor: 'Dr. Rajeshwari Swaminathan',
    recommendedPackage: 'Well Woman Health & Hormonal Screen',
    icon: Sparkles,
    severity: 'Medium'
  },
  {
    id: 'joint-pain',
    label: 'Knee arthritis, sciatica, backache or sports injury',
    department: 'Orthopedics',
    doctor: 'Dr. Vikramaditya Sen',
    recommendedPackage: 'Orthopedic Joint & Spine Pain Relief Program',
    icon: Activity,
    severity: 'Medium'
  },
  {
    id: 'skin-acne',
    label: 'Skin rashes, acne scars, hair fall or allergies',
    department: 'Dermatology',
    doctor: 'Dr. Ananya Roy Chowdhury',
    recommendedPackage: 'Executive Full Body Health Checkup',
    icon: Sun,
    severity: 'Low'
  },
  {
    id: 'sugar-fatigue',
    label: 'High blood sugar, chronic fatigue, BP or seasonal fever',
    department: 'General Medicine',
    doctor: 'Dr. K. N. Venkatesh',
    recommendedPackage: 'Comprehensive Diabetic Care & Complication Screen',
    icon: Stethoscope,
    severity: 'High'
  }
];

export const SymptomChecker = () => {
  const [selectedSymptom, setSelectedSymptom] = useState(SYMPTOM_DATA[0]);
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-teal-50/40 to-white border-y border-teal-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/80 px-3.5 py-1.5 rounded-full border border-teal-200 shadow-2xs">
            Interactive Symptom Navigator
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Not Sure Which Doctor to Consult?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Select your health symptom below for an instant medical department recommendation, consulting doctor, and diagnostic package.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Symptom Selector Buttons */}
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Select Your Primary Health Symptom:
            </p>
            {SYMPTOM_DATA.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedSymptom.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedSymptom(item)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between group ${
                    isSelected
                      ? 'bg-teal-900 text-white border-teal-800 shadow-md scale-[1.01]'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-teal-800 text-emerald-300'
                          : 'bg-teal-50 text-teal-700 group-hover:bg-teal-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        {item.label}
                      </p>
                      <p className={`text-[11px] ${isSelected ? 'text-teal-200' : 'text-slate-500'}`}>
                        Specialty: {item.department}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Recommendation Card */}
          <div className="lg:col-span-6">
            <Card className="p-8 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white border border-teal-700/60 shadow-2xl rounded-3xl space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 bg-teal-900/80 px-3 py-1 rounded-full border border-teal-600/50">
                  Recommended Specialty
                </span>
                <span className="text-[11px] font-semibold text-slate-300">
                  Care Pathway Match: 100%
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
                  {selectedSymptom.department}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Primary Consultant: <strong className="text-emerald-300">{selectedSymptom.doctor}</strong>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-teal-900/40 border border-teal-700/40 space-y-2">
                <p className="text-[11px] font-bold text-teal-200 uppercase tracking-wider">
                  Recommended Screening Package:
                </p>
                <p className="text-sm font-bold text-white">
                  {selectedSymptom.recommendedPackage}
                </p>
                <p className="text-xs text-slate-300">
                  Includes digital diagnostic tests and comprehensive doctor review.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  onClick={() => navigate(`/book-appointment?specialty=${selectedSymptom.department}`)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold shadow-md"
                >
                  Book {selectedSymptom.department} OPD
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => navigate('/services')}
                  className="flex-1 text-white border-teal-600 hover:bg-teal-900/60 font-semibold"
                >
                  View Packages
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
