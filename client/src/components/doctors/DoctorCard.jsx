import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar, CheckCircle, Languages, MapPin } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { formatCurrencyINR } from '../../utils/formatters';

export const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  return (
    <Card hoverEffect className="overflow-hidden flex flex-col h-full border border-slate-200/90">
      <div className="p-6 flex-1 flex flex-col">
        {/* Top: Avatar & Basic Info */}
        <div className="flex gap-4 items-start">
          <div className="relative shrink-0">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border border-slate-200 shadow-xs"
              loading="lazy"
            />
            {doctor.isFeatured && (
              <span className="absolute -bottom-2 -right-1 bg-teal-800 text-white text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md shadow-xs">
                Top Rated
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <Badge variant="primary" size="sm" className="mb-1.5 font-bold">
              {doctor.specialty}
            </Badge>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              <Link to={`/doctors/${doctor.slug}`} className="hover:text-teal-800 transition">
                {doctor.name}
              </Link>
            </h3>

            <p className="text-xs text-slate-600 font-medium line-clamp-1 mt-0.5">
              {doctor.qualification}
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
              <span className="font-semibold text-slate-700">{doctor.experienceYears}+ Yrs Exp</span>
              <span>•</span>
              <div className="flex items-center gap-1 text-amber-600 font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{doctor.rating}</span>
                <span className="text-slate-400 font-normal">({doctor.reviewCount})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio Snippet */}
        <p className="text-xs sm:text-sm text-slate-600 mt-4 line-clamp-2 leading-relaxed flex-1">
          {doctor.bio}
        </p>

        {/* Languages & OPD Room */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Languages className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate max-w-[150px]">{doctor.languages?.join(', ')}</span>
          </div>
          <div className="text-right font-semibold text-slate-800">
            Fee: <span className="text-teal-800 font-bold text-sm">{formatCurrencyINR(doctor.consultationFee)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex gap-2">
        <Link to={`/doctors/${doctor.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            View Profile
          </Button>
        </Link>
        <Button
          variant="primary"
          size="sm"
          icon={Calendar}
          className="flex-1"
          onClick={() => navigate(`/book-appointment?doctorId=${doctor._id}`)}
        >
          Book Slot
        </Button>
      </div>
    </Card>
  );
};
