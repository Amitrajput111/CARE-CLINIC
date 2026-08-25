import React from 'react';
import {
  Code2,
  Phone,
  Mail,
  MessageCircle,
  Award,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Laptop,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { DEVELOPER_INFO } from '../../utils/constants';

export const DeveloperShowcase = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-teal-950 to-slate-950 text-white relative overflow-hidden">
      {/* Subtle Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Developer Profile & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-900/80 border border-teal-600/50 text-emerald-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Platform Engineering & Architecture Spotlight</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight">
              Crafted by <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-white">
                {DEVELOPER_INFO.name}
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-teal-200">
              <span className="px-3 py-1 rounded-full bg-teal-800/80 border border-teal-700">
                🚀 {DEVELOPER_INFO.experience}
              </span>
              <span className="px-3 py-1 rounded-full bg-teal-800/80 border border-teal-700">
                🏥 Healthcare & Enterprise Web Architect
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Need a production-ready, accessible, high-conversion healthcare platform, hospital portal, e-commerce system, or custom enterprise web application like <strong>CARE CLINIC</strong>? Connect with me directly for freelance contracts, full-stack development, and technical consulting.
            </p>

            {/* Skill Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-medium text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Full-Stack React 19, Node.js & MongoDB</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero-Friction Booking & Payment Flows</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>High Performance & WCAG 2.1 AA Accessible</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Production Security, JWT & Rate Limiting</span>
              </div>
            </div>

            {/* Direct Contact CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href={`tel:${DEVELOPER_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition shadow-lg hover:shadow-emerald-500/20"
              >
                <Phone className="w-4 h-4 text-slate-950" />
                <span>Call {DEVELOPER_INFO.phone}</span>
              </a>

              <a
                href={DEVELOPER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-800 hover:bg-teal-700 text-white font-bold text-sm border border-teal-600 transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${DEVELOPER_INFO.email}?subject=Inquiry%20for%20Custom%20Website%20Development`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition"
              >
                <Mail className="w-4 h-4 text-teal-400" />
                <span>{DEVELOPER_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Developer Contact Card */}
          <div className="lg:col-span-5">
            <Card className="p-6 sm:p-8 bg-slate-800/90 border border-teal-700/60 shadow-2xl backdrop-blur-md text-white space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-700 via-emerald-600 to-teal-500 flex items-center justify-center font-extrabold text-2xl text-white shadow-md">
                  AR
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{DEVELOPER_INFO.name}</h3>
                  <p className="text-xs text-emerald-300 font-semibold">{DEVELOPER_INFO.role}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{DEVELOPER_INFO.experience}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 space-y-2 text-xs">
                <p className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
                  Direct Client Inquiries:
                </p>
                <div className="flex items-center justify-between text-slate-300">
                  <span>📞 Phone:</span>
                  <a href={`tel:${DEVELOPER_INFO.phone}`} className="font-bold text-white hover:text-emerald-400">
                    {DEVELOPER_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>✉️ Email:</span>
                  <a href={`mailto:${DEVELOPER_INFO.email}`} className="font-bold text-teal-300 hover:underline truncate max-w-[200px]">
                    {DEVELOPER_INFO.email}
                  </a>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>💬 WhatsApp:</span>
                  <a
                    href={DEVELOPER_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-400 hover:underline"
                  >
                    Available 24/7
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Specialized In:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {DEVELOPER_INFO.specialties.map((spec, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-teal-950 border border-teal-800/80 text-[11px] font-semibold text-teal-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`tel:${DEVELOPER_INFO.phone.replace(/\s+/g, '')}`}
                className="block w-full text-center py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-md"
              >
                Call for Website Development & Consultation &rarr;
              </a>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
