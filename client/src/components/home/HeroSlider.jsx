import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  ShieldCheck,
  Award,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
  Clock,
  ArrowRight,
  Sparkles,
  HeartPulse,
  Activity,
  CheckCircle2,
  Users
} from 'lucide-react';
import { Button } from '../common/Button';
import { CLINIC_INFO } from '../../utils/constants';

const SLIDES = [
  {
    id: 1,
    tag: 'Trusted Multi-Specialty Clinic',
    title: 'Advanced Medical Care, Closer to Your Family.',
    highlightText: 'Zero-Waiting Consultations.',
    description:
      'Bengaluru’s premier clinical center with 15+ senior AIIMS & CMC certified specialists. Guaranteed OPD consultation within 10 minutes of arrival.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600',
    ctaText: 'Book Appointment',
    ctaLink: '/book-appointment',
    secondaryText: 'Explore Specialists',
    secondaryLink: '/doctors',
    badge: 'NABH & NABL Accredited'
  },
  {
    id: 2,
    tag: 'NABL Certified Digital Pathology',
    title: 'Comprehensive Diagnostic Health Packages.',
    highlightText: 'Same-Day Digital Reports.',
    description:
      'Full body checkups, cardiac 2D Echo, hormonal screening, and doorstep blood sample collection in 60 minutes across Bengaluru.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1600',
    ctaText: 'View Health Packages',
    ctaLink: '/services',
    secondaryText: 'Book Home Sample',
    secondaryLink: CLINIC_INFO.whatsappUrl,
    isExternal: true,
    badge: 'Reports on WhatsApp in 4-12h'
  },
  {
    id: 3,
    tag: 'Senior Specialist Faculty',
    title: 'Consult Leading Doctors Across 6 Core Departments.',
    highlightText: 'Starting at ₹700 Fee.',
    description:
      'Cardiology, Pediatrics, Obstetrics & Gynecology, Orthopedics, Dermatology, and Internal Medicine with transparent fees and ethical prescriptions.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=1600',
    ctaText: 'Find Your Doctor',
    ctaLink: '/doctors',
    secondaryText: 'Instant Helpline',
    secondaryLink: `tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`,
    isExternal: true,
    badge: '100% Prescription Audit'
  }
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();
  const slideInterval = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (!isPaused) {
      slideInterval.current = setInterval(nextSlide, 5500);
    }
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [isPaused, currentSlide]);

  const slide = SLIDES[currentSlide];

  return (
    <div
      className="relative bg-slate-950 text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image Carousel with Smooth Fade & Scale */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center">
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.05]"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
            {/* Rich Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"></div>
          </div>
        ))}

        {/* Foreground Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
          <div className="max-w-3xl space-y-6 animate-fadeIn">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-900/80 border border-teal-500/50 text-emerald-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{slide.tag}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block ml-1"></span>
              <span className="text-white font-medium text-[11px]">{slide.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-tight">
              {slide.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-white">
                {slide.highlightText}
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-medium">
              {slide.description}
            </p>

            {/* Action Button Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={Calendar}
                onClick={() => navigate(slide.ctaLink)}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-6 py-3.5 rounded-2xl shadow-xl hover:shadow-emerald-500/20 text-sm"
              >
                {slide.ctaText}
              </Button>

              {slide.isExternal ? (
                <a
                  href={slide.secondaryLink}
                  target={slide.secondaryLink.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 backdrop-blur-md transition shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{slide.secondaryText}</span>
                </a>
              ) : (
                <Button
                  variant="outline"
                  size="lg"
                  icon={ArrowRight}
                  onClick={() => navigate(slide.secondaryLink)}
                  className="text-white border-slate-700 bg-slate-900/60 hover:bg-slate-800 px-5 py-3.5 rounded-2xl backdrop-blur-md text-sm font-bold"
                >
                  {slide.secondaryText}
                </Button>
              )}
            </div>

            {/* Fast Stats Bar */}
            <div className="pt-6 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>35,000+ Treated</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>4.9 / 5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Token Queue</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>From ₹700 Consult</span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-teal-700 text-white border border-slate-700 flex items-center justify-center backdrop-blur-md transition-all shadow-lg"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-teal-700 text-white border border-slate-700 flex items-center justify-center backdrop-blur-md transition-all shadow-lg"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel Slide Indicators & Auto-play Progress */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-emerald-400' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
