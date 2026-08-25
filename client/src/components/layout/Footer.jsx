import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  MessageCircle,
  Code2,
  Heart
} from 'lucide-react';
import { CLINIC_INFO, DEVELOPER_INFO, SPECIALTIES } from '../../utils/constants';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-600 flex items-center justify-center text-white shadow-md">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-white">
                CARE CLINIC
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              An advanced Indian multi-specialty clinical center providing accessible, ethical, and evidence-based outpatient consultations and diagnostic health packages.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-600/60 text-emerald-300 font-bold hover:bg-emerald-800/80 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: {CLINIC_INFO.phone}</span>
              </a>
              <span className="text-teal-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                OPD Open Today
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/doctors" className="hover:text-teal-400 transition">
                  Find a Doctor
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-teal-400 transition">
                  What We Provide (Packages)
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="hover:text-teal-400 transition">
                  Book Online Appointment
                </Link>
              </li>
              <li>
                <Link to="/track-appointment" className="hover:text-teal-400 transition">
                  Track Appointment Status
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-teal-400 transition">
                  About Our Clinic
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-teal-400 transition">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialties */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Specialties</h4>
            <ul className="space-y-2 text-sm">
              {SPECIALTIES.slice(0, 5).map((spec) => (
                <li key={spec.id}>
                  <Link
                    to={`/doctors?specialty=${spec.id}`}
                    className="hover:text-teal-400 transition flex items-center justify-between"
                  >
                    <span>{spec.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Timings */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Clinic Contacts</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <p className="leading-snug">{CLINIC_INFO.address}</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-white transition">
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition truncate max-w-[200px]">
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <p className="leading-snug">{CLINIC_INFO.workingHours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Credit Bar */}
        <div className="py-6 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <Code2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Engineered by <strong className="text-white">{DEVELOPER_INFO.name}</strong> ({DEVELOPER_INFO.experience} Full-Stack Production Engineering).
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300 font-semibold">
            <a href={`tel:${DEVELOPER_INFO.phone}`} className="hover:text-emerald-400 transition">
              📞 {DEVELOPER_INFO.phone}
            </a>
            <a href={DEVELOPER_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition">
              💬 WhatsApp
            </a>
            <a href={`mailto:${DEVELOPER_INFO.email}`} className="hover:text-teal-400 transition">
              ✉️ {DEVELOPER_INFO.email}
            </a>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              <strong>Demonstration Disclaimer:</strong> CARE CLINIC is a portfolio demonstration healthcare website. Not for real medical emergencies. Call 112 / 108 for emergency services.
            </span>
          </div>
          <p className="shrink-0">
            © {new Date().getFullYear()} CARE CLINIC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
