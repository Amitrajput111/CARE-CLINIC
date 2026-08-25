import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { formatCurrencyINR } from '../../utils/formatters';

export const ServiceCard = ({ service }) => {
  const navigate = useNavigate();

  const fallbackImage = 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800';

  return (
    <Card
      hoverEffect
      className="flex flex-col h-full overflow-hidden border border-slate-200/90 shadow-soft group hover:border-teal-400 hover:shadow-card transition-all duration-300 relative"
    >
      {/* Popular Ribbon */}
      {service.isPopular && (
        <div className="absolute top-3 right-3 z-10 bg-teal-800 text-white text-[10px] font-extrabold uppercase py-1 px-3 rounded-full shadow-md tracking-wider flex items-center gap-1 border border-teal-600">
          <Sparkles className="w-3 h-3 text-amber-300" />
          <span>Top Rated Package</span>
        </div>
      )}

      {/* Package Header Image with zoom on hover */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={service.image || fallbackImage}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter contrast-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
          <Badge variant="primary" size="sm" className="bg-teal-900/90 text-teal-200 border-teal-700/60 font-bold backdrop-blur-xs">
            {service.category}
          </Badge>
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-200 bg-slate-900/70 px-2.5 py-0.5 rounded-md backdrop-blur-xs">
            <Clock className="w-3.5 h-3.5 text-teal-400" />
            <span>{service.durationMinutes} mins</span>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-teal-900 transition-colors">
            <Link to={`/services/${service.slug}`} className="hover:underline">
              {service.name}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {service.shortDescription}
          </p>

          {/* Test Inclusions */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Key Diagnostic Tests:</p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {service.features?.slice(0, 3).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pricing & Doctor Review Tag */}
        <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between">
          <div>
            <span className="text-[11px] text-slate-500 font-medium block">All-Inclusive Package</span>
            <div className="text-2xl font-black text-slate-900">
              {formatCurrencyINR(service.price)}
            </div>
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
            ✓ Doctor Review Included
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
        <Link to={`/services/${service.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full font-semibold">
            View Details
          </Button>
        </Link>
        <Button
          variant="primary"
          size="sm"
          className="flex-1 font-bold shadow-xs"
          onClick={() => navigate(`/book-appointment?serviceId=${service._id}`)}
        >
          Book Package
        </Button>
      </div>
    </Card>
  );
};
