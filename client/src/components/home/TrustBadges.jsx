import React from 'react';
import { TRUST_METRICS } from '../../utils/constants';

export const TrustBadges = () => {
  return (
    <section className="py-10 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {TRUST_METRICS.map((metric, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white shadow-soft border border-slate-200/60">
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-teal-900 tracking-tight">
                {metric.number}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
