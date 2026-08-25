import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Calendar,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  Activity,
  ChevronDown,
  MessageCircle,
  Phone,
  Clock,
  MapPin,
  Mail,
  ShieldCheck,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { CLINIC_INFO, DEVELOPER_INFO } from '../../utils/constants';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll effect for elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services & Packages', path: '/services' },
    { label: 'Doctors & Specialists', path: '/doctors' },
    { label: 'Track Appointment', path: '/track-appointment' },
    { label: 'About Clinic', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="sticky top-0 z-50 transition-all duration-300">
      {/* 1. TOP UTILITY STRIP (High Trust & Quick Contact) */}
      <div className="bg-slate-950 text-slate-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          {/* Left: Location & Hours */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span className="font-medium">Indiranagar, Bengaluru</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-slate-400 border-l border-slate-800 pl-4">
              <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Mon–Sat: 8 AM – 9 PM | Sun: 9 AM – 2 PM</span>
            </div>
          </div>

          {/* Right: Direct Phone, WhatsApp & Email */}
          <div className="flex items-center gap-3.5 ml-auto">
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="hidden lg:flex items-center gap-1 text-slate-400 hover:text-teal-300 transition"
            >
              <Mail className="w-3 h-3 text-teal-400" />
              <span>{CLINIC_INFO.email}</span>
            </a>

            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/60 font-semibold transition"
            >
              <MessageCircle className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp: +91 9109265673</span>
            </a>

            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-bold transition pl-2 border-l border-slate-800"
            >
              <Phone className="w-3 h-3 text-red-400" />
              <span>Helpline: {CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION BAR */}
      <header
        className={`bg-white/95 backdrop-blur-md border-b transition-all duration-200 ${
          scrolled ? 'shadow-md border-slate-200/90 py-2.5' : 'shadow-xs border-slate-200/70 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* BRAND LOGO */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none shrink-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-950 via-teal-800 to-teal-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
                <Activity className="w-6 h-6 text-emerald-300 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-2xl tracking-tight text-teal-950 flex items-center gap-1.5 leading-none">
                  CARE CLINIC
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                </span>
                <span className="text-[10px] font-bold text-teal-700 tracking-wider uppercase mt-1">
                  Trusted care. Closer to you.
                </span>
              </div>
            </Link>

            {/* DESKTOP NAV LINKS */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 relative ${
                      isActive
                        ? 'text-teal-900 bg-teal-50/80 font-bold'
                        : 'text-slate-600 hover:text-teal-900 hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* RIGHT ACTIONS: CTA + AUTH */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {/* Primary Book Appointment Button */}
              <Button
                variant="primary"
                size="md"
                icon={Calendar}
                onClick={() => navigate('/book-appointment')}
                className="bg-teal-800 hover:bg-teal-900 text-white font-bold shadow-sm px-4 py-2.5 rounded-xl border border-teal-900"
              >
                Book Appointment
              </Button>

              {/* User Profile / Sign In */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 border border-slate-200 transition"
                    aria-expanded={userDropdownOpen}
                  >
                    <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-black text-xs">
                      {user.name.charAt(0)}
                    </div>
                    <span className="max-w-[100px] truncate">{user.name}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-50 text-teal-800 uppercase">
                          {user.role}
                        </span>
                      </div>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-teal-50 hover:text-teal-900 font-semibold"
                        >
                          <LayoutDashboard className="w-4 h-4 text-teal-700" />
                          Admin Operations Portal
                        </Link>
                      )}

                      <Link
                        to="/track-appointment"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-teal-50 hover:text-teal-900 font-semibold"
                      >
                        <Calendar className="w-4 h-4 text-slate-500" />
                        My Appointments
                      </Link>

                      <button
                        onClick={logout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 font-semibold text-left border-t border-slate-100 mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login">
                  <Button variant="outline" size="md" className="text-xs font-bold py-2.5 px-3.5">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>

            {/* MOBILE BURGER & QUICK ACTIONS */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                variant="primary"
                size="sm"
                icon={Calendar}
                onClick={() => navigate('/book-appointment')}
                className="text-xs font-bold px-3 py-1.5"
              >
                Book
              </Button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE SLIDE-DOWN DRAWER */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-xl text-sm font-bold transition ${
                      isActive
                        ? 'bg-teal-50 text-teal-900 font-extrabold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-2 space-y-2">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp (+91 9109265673)
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              {user ? (
                <>
                  <div className="px-3 py-2 bg-slate-50 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Signed in as</p>
                    <p className="text-sm font-bold text-slate-900">{user.name}</p>
                  </div>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-2 bg-teal-800 text-white rounded-xl font-bold text-xs"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Admin Portal
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2 text-red-600 bg-red-50 rounded-xl font-bold text-xs"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full text-xs font-bold py-2.5">
                    Doctor / Patient Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
