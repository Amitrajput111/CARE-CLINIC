import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Calendar, Clock, MapPin, CheckCircle, AlertCircle, Phone, User, Building } from 'lucide-react';
import { appointmentService } from '../services/appointmentService';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatCurrencyINR, formatDate, getStatusBadgeColor } from '../utils/formatters';

export const AppointmentTracker = () => {
  const [searchParams] = useSearchParams();
  const [bookingId, setBookingId] = useState(searchParams.get('bookingId') || '');
  const [identifier, setIdentifier] = useState(''); // phone or email
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    if (e) e.preventDefault();
    if (!bookingId.trim()) {
      setError('Please enter your Booking Reference ID (e.g. CC-2026-881901)');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setAppointment(null);
      const res = await appointmentService.trackAppointment(bookingId.trim(), identifier.trim());
      setAppointment(res.appointment);
    } catch (err) {
      setError(err.message || 'No appointment found with this Booking ID.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchParams.get('bookingId')) {
      handleTrack();
    }
  }, [searchParams]);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            Appointment Status
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Track Your Appointment
          </h1>
          <p className="text-sm text-slate-600">
            Enter your Booking Reference ID from your SMS or confirmation voucher.
          </p>
        </div>

        {/* Lookup Card */}
        <Card className="p-6 sm:p-8 border border-slate-200/90 shadow-soft">
          <form onSubmit={handleTrack} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Booking ID"
                required
                placeholder="e.g. CC-2026-881901"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value.toUpperCase())}
              />
              <Input
                label="Registered Mobile or Email (Optional)"
                placeholder="Verify patient phone or email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-bold"
              icon={Search}
              isLoading={loading}
            >
              Search Appointment
            </Button>
          </form>

          {error && (
            <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </Card>

        {/* Appointment Result Card */}
        {appointment && (
          <Card className="p-6 sm:p-8 border-2 border-teal-800/30 shadow-card bg-white animate-fadeIn space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs text-slate-400 font-semibold uppercase">Booking Status</span>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusBadgeColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    ID: <strong>{appointment.bookingId}</strong>
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 font-semibold uppercase">Fee Payable</span>
                <p className="text-xl font-black text-slate-900">
                  {formatCurrencyINR(appointment.fee)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Doctor Details */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase">Doctor / Department</span>
                <h4 className="text-base font-bold text-slate-900">{appointment.doctor?.name}</h4>
                <p className="text-xs text-teal-800 font-semibold">{appointment.doctor?.specialty}</p>
                <p className="text-xs text-slate-500">📍 {appointment.doctor?.opdRoom}</p>
              </div>

              {/* Schedule */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                  <Calendar className="w-4 h-4 text-teal-700" />
                  <span>{formatDate(appointment.appointmentDate)}</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                  <Clock className="w-4 h-4 text-teal-700" />
                  <span>{appointment.appointmentTime}</span>
                </div>
                <p className="text-slate-500 capitalize pt-1">
                  Mode: <strong>{appointment.consultationType}</strong>
                </p>
              </div>
            </div>

            {/* Patient Info */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span>Patient: <strong>{appointment.patientName}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{appointment.patientPhone}</span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
