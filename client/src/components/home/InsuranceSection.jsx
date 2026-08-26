import React from 'react';
import { ShieldCheck, CheckCircle2, HelpCircle, FileText } from 'lucide-react';
import { Card } from '../common/Card';

const TPA_PARTNERS = [
  'Star Health Insurance',
  'HDFC ERGO Health',
  'ICICI Lombard',
  'Medi Assist TPA',
  'Care Health Insurance',
  'Vidal Health TPA',
  'Bajaj Allianz General',
  'Niva Bupa Health'
];

export const InsuranceSection = () => {
  return (
    <section className="py-14 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-50 via-slate-50 to-teal-50 p-8 sm:p-10 rounded-3xl border border-teal-200/70 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-teal-800 text-xs font-bold uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-teal-200">
                <ShieldCheck className="w-4 h-4 text-teal-700" />
                <span>Cashless TPA Network</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Cashless Diagnostics & Insurance Assistance
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We support cashless claims and easy outpatient reimbursement documentation across all major Indian insurance providers and Third-Party Administrators (TPAs).
              </p>
              <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-teal-900">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> On-site Insurance Desk
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Fast Pre-Authorization
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                Empanelled Health Insurance & TPA Partners:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TPA_PARTNERS.map((partner, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded-xl border border-slate-200/90 text-center text-xs font-bold text-slate-800 shadow-2xs hover:border-teal-400 hover:shadow-xs transition"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
