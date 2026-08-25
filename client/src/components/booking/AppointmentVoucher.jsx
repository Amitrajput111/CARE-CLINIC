import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Printer,
  Download,
  Share2,
  Home,
  ShieldCheck,
  Building
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { CLINIC_INFO } from '../../utils/constants';
import { formatCurrencyINR, formatDate } from '../../utils/formatters';

export const AppointmentVoucher = ({ appointment, onNewBooking }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Badge Banner */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Appointment Confirmed!
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          We have reserved your consultation slot. A confirmation SMS & WhatsApp slip has been dispatched to{' '}
          <strong className="text-slate-800">{appointment.patientPhone}</strong>.
        </p>
      </div>

      {/* Printable Digital Voucher Card */}
      <Card className="p-6 sm:p-8 border-2 border-teal-800/20 shadow-xl relative overflow-hidden bg-white print:border print:shadow-none">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-teal-800 uppercase tracking-widest">
              Consultation Slip
            </span>
            <div className="text-2xl font-black text-teal-950 mt-0.5">
              CARE CLINIC
            </div>
            <p className="text-xs text-slate-500">{CLINIC_INFO.address}</p>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 uppercase">Booking Reference</span>
            <div className="text-xl font-mono font-black text-teal-900 bg-teal-50 px-3 py-1 rounded-xl border border-teal-200">
              {appointment.bookingId}
            </div>
          </div>
        </div>

        {/* Doctor & Appointment Slot Block */}
        <div className="py-6 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase">Consulting Specialist</span>
            <h4 className="text-base font-bold text-slate-900">
              {appointment.doctor?.name || 'Assigned Specialist'}
            </h4>
            <p className="text-xs text-teal-800 font-semibold">{appointment.doctor?.specialty}</p>
            <p className="text-xs text-slate-500">{appointment.doctor?.qualification}</p>
            <p className="text-xs text-slate-500 font-medium pt-1">
              📍 {appointment.doctor?.opdRoom || 'OPD Wing A'}
            </p>
          </div>

          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-sm text-slate-800 font-bold">
              <Calendar className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{formatDate(appointment.appointmentDate)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-800 font-bold">
              <Clock className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{appointment.appointmentTime}</span>
            </div>
            <div className="text-xs text-slate-500 pt-1">
              Type: <strong className="capitalize">{appointment.consultationType}</strong>
            </div>
          </div>
        </div>

        {/* Patient Details & Fee Block */}
        <div className="py-6 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1.5">
            <span className="font-semibold text-slate-400 uppercase block mb-1">Patient Info</span>
            <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>{appointment.patientName}</span>
              {appointment.patientAge && (
                <span className="font-normal text-slate-500 text-xs">({appointment.patientAge}y, {appointment.patientGender})</span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{appointment.patientPhone}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{appointment.patientEmail}</span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-slate-400 uppercase block mb-1">Payment & Package</span>
            {appointment.service && (
              <p className="text-slate-700 font-medium">
                Package: <strong>{appointment.service.name}</strong>
              </p>
            )}
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-slate-600 font-medium">Estimated Fee:</span>
              <span className="text-lg font-black text-slate-900">
                {formatCurrencyINR(appointment.fee)}
              </span>
            </div>
            <div className="text-right">
              <span className="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                Pay at Clinic Counter
              </span>
            </div>
          </div>
        </div>

        {/* Patient Instructions */}
        <div className="pt-6 text-xs text-slate-500 space-y-1.5 bg-slate-50/50 -mx-6 -mb-6 p-6">
          <p className="font-bold text-slate-700">Important Instructions for Visit:</p>
          <ul className="list-disc list-inside space-y-1 text-[11px]">
            <li>Please arrive 10 minutes prior to your slot time for contactless token check-in.</li>
            <li>Present this Booking ID (<strong>{appointment.bookingId}</strong>) at the reception counter.</li>
            <li>Carry previous medical prescriptions, lab reports, and ongoing medication strips.</li>
          </ul>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
        <Button variant="outline" size="md" icon={Printer} onClick={handlePrint}>
          Print Slip
        </Button>
        <Link to={`/track-appointment?bookingId=${appointment.bookingId}`}>
          <Button variant="outline" size="md">
            Track Status Online
          </Button>
        </Link>
        <Link to="/">
          <Button variant="primary" size="md" icon={Home}>
            Back to Homepage
          </Button>
        </Link>
      </div>
    </div>
  );
};
