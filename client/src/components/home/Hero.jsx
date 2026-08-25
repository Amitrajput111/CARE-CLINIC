import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ShieldCheck, Clock, Award, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export const Hero = () => {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden bg-gradient-to-b from-teal-950 via-teal-900 to-slate-900 text-white">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-800/80 border border-teal-600/40 text-teal-200 text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>NABH Standards & NABL Accredited Multi-Specialty Clinic</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-[1.12]">
              Trusted care. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-300 to-teal-100">
                Closer to you.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
              Experience prompt, compassionate consultations with Bengaluru’s leading specialists in Cardiology, Pediatrics, Gynecology, and General Medicine. Zero long waiting lines.
            </p>

            {/* Value checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm font-medium text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified Senior Specialist Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent Consult Fees (From ₹700)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Digital Lab Reports in 4–12 Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Cashless TPA Insurance Support</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link to="/book-appointment">
                <Button
                  variant="primary"
                  size="lg"
                  icon={Calendar}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold border-none shadow-lg hover:shadow-emerald-500/20"
                >
                  Book Instant Appointment
                </Button>
              </Link>
              <Link to="/doctors">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-slate-800/80 text-white border-slate-700 hover:bg-slate-800 hover:border-slate-600"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  View All Specialists
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Doctor Visual with Realistic Clinical Backdrop */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800/80">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
                  alt="Senior Physician at CARE CLINIC"
                  className="w-full h-[420px] object-cover object-top filter contrast-[1.05]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/90 text-[11px] font-bold text-slate-950 uppercase tracking-wider">
                      OPD On Duty
                    </span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold">Dr. Arjun Rampal Varma</h3>
                  <p className="text-xs text-slate-300">Senior Interventional Cardiologist • AIIMS</p>
                </div>
              </div>

              {/* Floating Floating Stat Badge */}
              <div className="absolute -top-4 -left-4 bg-white text-slate-900 rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-800 font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Average OPD Wait</p>
                  <p className="text-base font-black text-slate-900">&lt; 10 Minutes</p>
                </div>
              </div>

              {/* Floating Rating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white text-slate-900 rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Patient Satisfaction</p>
                  <p className="text-base font-black text-slate-900">4.9 / 5.0 (3.5k+)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
