import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Clock,
  Calendar,
  ArrowLeft,
  Languages,
  MapPin,
  Award,
  CheckCircle,
  ShieldCheck,
  Building
} from 'lucide-react';
import { doctorService } from '../services/doctorService';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatCurrencyINR } from '../utils/formatters';

export const DoctorDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const res = await doctorService.getDoctorBySlug(slug);
        setDoctor(res.doctor);
      } catch (err) {
        console.error('Failed to load doctor profile', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [slug]);

  if (loading) {
    return <LoadingSpinner text="Loading doctor profile..." />;
  }

  if (!doctor) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">Doctor not found</h2>
        <Link to="/doctors" className="text-teal-700 font-semibold mt-2 inline-block">
          &larr; Back to all doctors
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link */}
        <Link
          to="/doctors"
          className="inline-flex items-center gap-2 text-xs font-bold text-teal-800 hover:text-teal-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Doctors</span>
        </Link>

        {/* Doctor Header Card */}
        <Card className="p-6 sm:p-10 border border-slate-200/90 shadow-card">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl object-cover object-top border-2 border-slate-200 shadow-md shrink-0"
            />

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="primary" size="md" className="font-bold">
                  {doctor.specialty}
                </Badge>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{doctor.rating}</span>
                  <span className="text-slate-500 font-normal">({doctor.reviewCount} reviews)</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {doctor.name}
              </h1>

              <p className="text-sm font-semibold text-slate-700">{doctor.qualification}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                <span className="font-bold text-slate-800">
                  ⏱️ {doctor.experienceYears}+ Years Clinical Experience
                </span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-teal-700" />
                  <span>{doctor.languages?.join(', ')}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-700" />
                  <span>{doctor.opdRoom}</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 pt-2 leading-relaxed">{doctor.bio}</p>

              {/* Booking CTA Bar */}
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 font-medium">Consultation Fee</span>
                  <div className="text-2xl font-black text-slate-900">
                    {formatCurrencyINR(doctor.consultationFee)}
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  icon={Calendar}
                  className="font-bold shadow-md"
                  onClick={() => navigate(`/book-appointment?doctorId=${doctor._id}`)}
                >
                  Book Consultation Slot
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Detailed Bio & Consultation Schedule */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Detailed About */}
          <div className="md:col-span-7 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">About {doctor.name}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {doctor.about || doctor.bio}
              </p>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Clinical Standards & Practice
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Evidence-based diagnosis and conservative medical therapy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Detailed explanation of test results and prescriptions</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Weekly OPD Schedule */}
          <div className="md:col-span-5 space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-700" />
                <span>OPD Consultation Schedule</span>
              </h3>

              <div className="space-y-2 text-xs">
                {doctor.availability?.map((avail, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <span className="font-bold text-slate-800">{avail.dayName}</span>
                    <span className="text-slate-600 font-medium">
                      {avail.startTime} – {avail.endTime}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant="primary"
                size="md"
                className="w-full mt-2"
                onClick={() => navigate(`/book-appointment?doctorId=${doctor._id}`)}
              >
                Check Available Slots & Book
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
