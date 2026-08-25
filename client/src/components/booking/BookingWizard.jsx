import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building,
  Video,
  Sparkles,
  Phone,
  Mail,
  FileText
} from 'lucide-react';
import { doctorService } from '../../services/doctorService';
import { serviceService } from '../../services/serviceService';
import { appointmentService } from '../../services/appointmentService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { AppointmentVoucher } from './AppointmentVoucher';
import { SPECIALTIES } from '../../utils/constants';
import { formatCurrencyINR, formatDate } from '../../utils/formatters';

export const BookingWizard = ({ initialDoctorId = null, initialServiceId = null }) => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Master options from server
  const [doctorsList, setDoctorsList] = useState([]);
  const [servicesList, setServicesList] = useState([]);

  // Dynamic state
  const [selectedSpecialty, setSelectedSpecialty] = useState(searchParams.get('specialty') || 'All');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(
    searchParams.get('date') || new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [consultationType, setConsultationType] = useState('in-person');

  // Patient form fields
  const [patientData, setPatientData] = useState({
    patientName: user?.name || '',
    patientEmail: user?.email || '',
    patientPhone: user?.phone || '',
    patientAge: '',
    patientGender: 'Male',
    symptoms: '',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState({});

  // 1. Initial Load of Doctors and Services
  useEffect(() => {
    const initData = async () => {
      try {
        setLoadingData(true);
        const [docsRes, srvRes] = await Promise.all([
          doctorService.getDoctors(),
          serviceService.getServices()
        ]);

        const docs = docsRes.doctors || [];
        const srvs = srvRes.services || [];
        setDoctorsList(docs);
        setServicesList(srvs);

        // Pre-select if initial IDs provided in query params or props
        const docIdToSelect = initialDoctorId || searchParams.get('doctorId');
        const srvIdToSelect = initialServiceId || searchParams.get('serviceId');

        if (docIdToSelect) {
          const matchedDoc = docs.find((d) => d._id === docIdToSelect);
          if (matchedDoc) {
            setSelectedDoctor(matchedDoc);
            setSelectedSpecialty(matchedDoc.specialty);
            setCurrentStep(3); // Jump straight to slot selection
          }
        } else if (srvIdToSelect) {
          const matchedSrv = srvs.find((s) => s._id === srvIdToSelect);
          if (matchedSrv) {
            setSelectedService(matchedSrv);
            setSelectedSpecialty(matchedSrv.category);
            setCurrentStep(2); // Jump to doctor selection
          }
        }
      } catch (err) {
        addToast('Failed to initialize booking catalog. Please check backend connection.', 'error');
      } finally {
        setLoadingData(false);
      }
    };

    initData();
  }, [initialDoctorId, initialServiceId, searchParams]);

  // 2. Fetch Available Slots whenever Doctor or Date changes
  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      const fetchSlots = async () => {
        try {
          setLoadingSlots(true);
          setSelectedTimeSlot('');
          const res = await doctorService.getAvailableSlots(selectedDoctor._id, selectedDate);
          setAvailableSlots(res.slots || []);
        } catch (err) {
          setAvailableSlots([]);
        } finally {
          setLoadingSlots(false);
        }
      };

      fetchSlots();
    }
  }, [selectedDoctor, selectedDate]);

  // Filtered doctors based on chosen specialty
  const filteredDoctors = doctorsList.filter((doc) => {
    if (selectedSpecialty === 'All') return true;
    return doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
  });

  // Step Validation Handlers
  const handleNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!selectedDoctor) {
        addToast('Please select a doctor to continue.', 'error');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!selectedDate || !selectedTimeSlot) {
        addToast('Please choose an available appointment date and time slot.', 'error');
        return;
      }
      setCurrentStep(4);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Form Field Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPatientData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Final Submit Handler
  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    // Client-side Validation
    const errors = {};
    if (!patientData.patientName.trim()) errors.patientName = 'Patient full name is required';
    if (!patientData.patientEmail.trim() || !/\S+@\S+\.\S+/.test(patientData.patientEmail)) {
      errors.patientEmail = 'A valid email address is required';
    }
    if (!patientData.patientPhone.trim() || patientData.patientPhone.replace(/\D/g, '').length < 10) {
      errors.patientPhone = 'A valid 10-digit mobile number is required';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      addToast('Please fix the errors in patient details.', 'error');
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        patientName: patientData.patientName.trim(),
        patientEmail: patientData.patientEmail.trim(),
        patientPhone: patientData.patientPhone.trim(),
        patientAge: patientData.patientAge ? Number(patientData.patientAge) : undefined,
        patientGender: patientData.patientGender,
        doctor: selectedDoctor._id,
        service: selectedService?._id || undefined,
        appointmentDate: selectedDate,
        appointmentTime: selectedTimeSlot,
        consultationType,
        symptoms: patientData.symptoms,
        notes: patientData.notes
      };

      const res = await appointmentService.createAppointment(payload);
      setConfirmedBooking(res.appointment);
      addToast('Appointment booked successfully!', 'success');
      setCurrentStep(5);
    } catch (err) {
      addToast(err.message || 'Failed to book appointment. Slot may have been taken.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingData) {
    return <LoadingSpinner text="Preparing clinical scheduling system..." />;
  }

  // Step 5: Confirmation Voucher View
  if (currentStep === 5 && confirmedBooking) {
    return (
      <AppointmentVoucher
        appointment={confirmedBooking}
        onNewBooking={() => {
          setConfirmedBooking(null);
          setCurrentStep(1);
          setSelectedDoctor(null);
          setSelectedService(null);
          setSelectedTimeSlot('');
        }}
      />
    );
  }

  const steps = [
    { number: 1, title: 'Specialty / Package' },
    { number: 2, title: 'Choose Doctor' },
    { number: 3, title: 'Date & Time Slot' },
    { number: 4, title: 'Patient Details' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Progress Wizard Steps */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-soft">
        <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
          {steps.map((step) => {
            const isDone = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            return (
              <div key={step.number} className="text-center relative">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 mx-auto rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-200 ${
                    isDone
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : isCurrent
                      ? 'bg-teal-800 text-white ring-4 ring-teal-100 shadow-xs'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isDone ? <CheckCircle className="w-5 h-5" /> : step.number}
                </div>
                <p
                  className={`text-[11px] sm:text-xs font-semibold mt-2 truncate ${
                    isCurrent ? 'text-teal-900 font-bold' : isDone ? 'text-slate-700' : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Select Specialty or Health Package */}
      {currentStep === 1 && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Step 1: Choose Specialty or Department</h3>
            <p className="text-sm text-slate-500 mt-1">
              Select the medical discipline or specialized health screening you need.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <button
              type="button"
              onClick={() => setSelectedSpecialty('All')}
              className={`p-4 rounded-2xl text-left border transition-all ${
                selectedSpecialty === 'All'
                  ? 'bg-teal-50/80 border-teal-600 ring-2 ring-teal-600/30'
                  : 'bg-slate-50 hover:bg-slate-100/60 border-slate-200'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-teal-800 text-white flex items-center justify-center font-bold text-xs mb-2">
                All
              </div>
              <p className="text-sm font-bold text-slate-900">All Specialists</p>
              <p className="text-xs text-slate-500 mt-0.5">{doctorsList.length} Consultants</p>
            </button>

            {SPECIALTIES.map((spec) => {
              const isSelected = selectedSpecialty.toLowerCase() === spec.id.toLowerCase();
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedSpecialty(spec.id)}
                  className={`p-4 rounded-2xl text-left border transition-all ${
                    isSelected
                      ? 'bg-teal-50/80 border-teal-600 ring-2 ring-teal-600/30'
                      : 'bg-slate-50 hover:bg-slate-100/60 border-slate-200'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900">{spec.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{spec.description}</p>
                </button>
              );
            })}
          </div>

          {/* Optional: Pick Health Checkup Package instead */}
          {servicesList.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Or Attach a Health Package (Optional)
              </label>
              <select
                value={selectedService?._id || ''}
                onChange={(e) => {
                  const srv = servicesList.find((s) => s._id === e.target.value);
                  setSelectedService(srv || null);
                }}
                className="w-full bg-slate-50 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-teal-600 focus:outline-none"
              >
                <option value="">No package (Regular Doctor OPD Consultation)</option>
                {servicesList.map((srv) => (
                  <option key={srv._id} value={srv._id}>
                    {srv.name} ({formatCurrencyINR(srv.price)})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <Button
              variant="primary"
              size="lg"
              onClick={handleNextStep}
              icon={ChevronRight}
              iconPosition="right"
            >
              Continue to Choose Doctor
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 2: Choose Doctor */}
      {currentStep === 2 && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Step 2: Choose Consulting Doctor</h3>
              <p className="text-sm text-slate-500 mt-1">
                Showing specialists for: <strong className="text-slate-800">{selectedSpecialty}</strong>
              </p>
            </div>
            <button
              onClick={() => setSelectedSpecialty('All')}
              className="text-xs font-bold text-teal-800 hover:underline"
            >
              Show all doctors
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDoctors.map((doc) => {
              const isSelected = selectedDoctor?._id === doc._id;
              return (
                <div
                  key={doc._id}
                  onClick={() => setSelectedDoctor(doc)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-teal-50/70 border-teal-700 ring-2 ring-teal-700/20 shadow-xs'
                      : 'bg-white hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex gap-3.5 items-start">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-teal-800 bg-teal-100/60 px-2 py-0.5 rounded-full">
                          {doc.specialty}
                        </span>
                        <span className="text-xs font-bold text-slate-900">
                          {formatCurrencyINR(doc.consultationFee)}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 truncate mt-1">{doc.name}</h4>
                      <p className="text-xs text-slate-500 truncate">{doc.qualification}</p>
                      <p className="text-xs text-slate-600 font-medium mt-1">
                        ⭐ {doc.rating} • {doc.experienceYears} Years Experience
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <Button variant="outline" size="md" onClick={handlePrevStep} icon={ChevronLeft}>
              Back
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={handleNextStep}
              disabled={!selectedDoctor}
              icon={ChevronRight}
              iconPosition="right"
            >
              Select Date & Slot
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: Date & Slot Selection */}
      {currentStep === 3 && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Step 3: Select Date & Available Slot</h3>
            <p className="text-sm text-slate-500 mt-1">
              Consulting with <strong className="text-slate-800">{selectedDoctor?.name}</strong> (
              {selectedDoctor?.specialty})
            </p>
          </div>

          {/* Consultation Type Selector */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setConsultationType('in-person')}
              className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-bold transition ${
                consultationType === 'in-person'
                  ? 'bg-teal-800 text-white border-teal-800 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>In-Clinic OPD Visit</span>
            </button>
            <button
              type="button"
              onClick={() => setConsultationType('teleconsultation')}
              className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-bold transition ${
                consultationType === 'teleconsultation'
                  ? 'bg-teal-800 text-white border-teal-800 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Online Video Consult</span>
            </button>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Appointment Date
            </label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full sm:w-64 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          {/* Slots Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                Available Time Slots for {formatDate(selectedDate)}
              </label>
              {loadingSlots && <span className="text-xs text-teal-800 font-medium">Checking live schedule...</span>}
            </div>

            {loadingSlots ? (
              <LoadingSpinner text="Computing slot availability..." size="sm" />
            ) : availableSlots.length === 0 ? (
              <div className="p-6 text-center bg-amber-50/60 rounded-2xl border border-amber-200 text-amber-900 text-xs">
                Doctor is not available on this date or all slots are fully booked. Please select another date.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {availableSlots.map((slot, idx) => {
                  const isSelected = selectedTimeSlot === slot.time;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => setSelectedTimeSlot(slot.time)}
                      className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-teal-800 text-white border-teal-800 shadow-xs'
                          : slot.isAvailable
                          ? 'bg-white hover:bg-teal-50 border-slate-200 text-slate-800 hover:border-teal-300'
                          : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through'
                      }`}
                    >
                      <span>{slot.time}</span>
                      {slot.isAvailable ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      ) : (
                        <span className="text-[10px] uppercase font-normal text-slate-400">Booked</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <Button variant="outline" size="md" onClick={handlePrevStep} icon={ChevronLeft}>
              Back
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={handleNextStep}
              disabled={!selectedTimeSlot}
              icon={ChevronRight}
              iconPosition="right"
            >
              Patient Details
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 4: Patient Details & Review */}
      {currentStep === 4 && (
        <form onSubmit={handleBookingSubmit}>
          <Card className="p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Step 4: Patient Information</h3>
              <p className="text-sm text-slate-500 mt-1">
                Enter contact details for digital appointment confirmation slip.
              </p>
            </div>

            {/* Booking Summary Strip */}
            <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="text-teal-900 font-bold text-sm">{selectedDoctor?.name}</span>
                <p className="text-slate-600">{selectedDoctor?.specialty} • {selectedDoctor?.opdRoom}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">
                  {formatDate(selectedDate)} at {selectedTimeSlot}
                </p>
                <p className="text-teal-900 font-bold text-sm">
                  Fee: {formatCurrencyINR(selectedService?.price || selectedDoctor?.consultationFee)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Patient Full Name"
                name="patientName"
                value={patientData.patientName}
                onChange={handleInputChange}
                error={formErrors.patientName}
                required
                icon={User}
                placeholder="e.g. Ramesh Kumar"
              />

              <Input
                label="Mobile Number (for SMS & WhatsApp Slip)"
                name="patientPhone"
                type="tel"
                value={patientData.patientPhone}
                onChange={handleInputChange}
                error={formErrors.patientPhone}
                required
                icon={Phone}
                placeholder="e.g. +91 98765 43210"
              />

              <Input
                label="Email Address"
                name="patientEmail"
                type="email"
                value={patientData.patientEmail}
                onChange={handleInputChange}
                error={formErrors.patientEmail}
                required
                icon={Mail}
                placeholder="e.g. patient@example.com"
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Age"
                  name="patientAge"
                  type="number"
                  min="0"
                  max="120"
                  value={patientData.patientAge}
                  onChange={handleInputChange}
                  placeholder="e.g. 35"
                />

                <Select
                  label="Gender"
                  name="patientGender"
                  value={patientData.patientGender}
                  onChange={handleInputChange}
                  options={[
                    { value: 'Male', label: 'Male' },
                    { value: 'Female', label: 'Female' },
                    { value: 'Other', label: 'Other' },
                    { value: 'Prefer not to say', label: 'Prefer not to say' }
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Chief Medical Concern / Symptoms (Optional)
              </label>
              <textarea
                name="symptoms"
                rows="2"
                value={patientData.symptoms}
                onChange={handleInputChange}
                placeholder="Briefly mention your symptoms (e.g. chest discomfort, high fever, routine checkup)..."
                className="w-full bg-white text-slate-900 text-sm rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
              ></textarea>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <Button variant="outline" size="md" onClick={handlePrevStep} icon={ChevronLeft}>
                Back
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                icon={CheckCircle}
                className="bg-emerald-600 hover:bg-emerald-700 font-bold"
              >
                Confirm & Get Booking Voucher
              </Button>
            </div>
          </Card>
        </form>
      )}
    </div>
  );
};
