import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  ArrowLeft,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { serviceService } from '../services/serviceService';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatCurrencyINR } from '../utils/formatters';

export const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [relatedDoctors, setRelatedDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await serviceService.getServiceBySlug(slug);
        setService(res.service);
        setRelatedDoctors(res.relatedDoctors || []);
      } catch (err) {
        console.error('Failed to load service detail', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  if (loading) {
    return <LoadingSpinner text="Fetching health package details..." />;
  }

  if (!service) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">Package not found</h2>
        <Link to="/services" className="text-teal-700 font-semibold mt-2 inline-block">
          &larr; Back to all packages
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link */}
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-bold text-teal-800 hover:text-teal-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Packages</span>
        </Link>

        {/* Hero Card */}
        <Card className="p-6 sm:p-10 border border-slate-200/90 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="md">
                  {service.category}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Clock className="w-3.5 h-3.5 text-teal-700" />
                  <span>{service.durationMinutes} Minutes Turnaround</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {service.name}
              </h1>

              <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                {service.shortDescription}
              </p>
            </div>

            {/* Price Box & CTA */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shrink-0 text-center lg:text-right space-y-3">
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase">Package Fee</span>
                <div className="text-3xl font-black text-slate-900">
                  {formatCurrencyINR(service.price)}
                </div>
                <span className="text-[11px] text-emerald-700 font-medium">Includes doctor review</span>
              </div>

              <Button
                variant="primary"
                size="lg"
                icon={Calendar}
                className="w-full font-bold shadow-sm"
                onClick={() => navigate(`/book-appointment?serviceId=${service._id}`)}
              >
                Book Package Slot
              </Button>
            </div>
          </div>

          {/* Body Sections */}
          <div className="pt-8 space-y-8">
            {/* Description */}
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Package Overview</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{service.description}</p>
            </div>

            {/* Inclusions */}
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-3">Diagnostic Inclusions & Tests</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features?.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-800"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patient Preparation Instructions */}
            {service.preparationInstructions?.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4" />
                  <span>Pre-Test Preparation Guidelines</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-amber-950">
                  {service.preparationInstructions.map((inst, i) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
