import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
  Building,
  ShieldCheck
} from 'lucide-react';
import { appointmentService } from '../services/appointmentService';
import { useToast } from '../context/ToastContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { CLINIC_INFO } from '../utils/constants';

export const Contact = () => {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }

    try {
      setLoading(true);
      await appointmentService.submitContact(formData);
      setSubmitted(true);
      addToast('Your inquiry has been sent successfully!', 'success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      addToast(err.message || 'Failed to send message. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            Contact & Patient Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We're Here to Assist You
          </h1>
          <p className="text-sm text-slate-600">
            Connect directly via Call, WhatsApp, Email, or visit our Indiranagar medical center in Bengaluru.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Col: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6 space-y-4 border border-slate-200/90 shadow-soft">
              <h3 className="text-base font-bold text-slate-900">Direct Contact Channels</h3>

              <div className="space-y-3.5 text-xs text-slate-600">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Front Desk & Consultations</p>
                    <a href={`tel:${CLINIC_INFO.phone}`} className="mt-0.5 text-teal-900 font-bold hover:underline block">
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Instant WhatsApp Support</p>
                    <a
                      href={CLINIC_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 text-emerald-700 font-bold hover:underline block"
                    >
                      Chat on WhatsApp (+91 9109265673)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Official Email</p>
                    <a href={`mailto:${CLINIC_INFO.email}`} className="mt-0.5 text-teal-900 font-semibold hover:underline block">
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Working Hours</p>
                    <p className="mt-0.5">{CLINIC_INFO.workingHours}</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Clinic Address</p>
                    <p className="mt-0.5 leading-relaxed">{CLINIC_INFO.address}</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-teal-900 text-white border-none shadow-md space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Corporate & TPA Insurance Desk</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                For corporate health packages, annual employee wellness checkups, or cashless insurance queries, email us directly at <strong className="text-white">{CLINIC_INFO.email}</strong> or call <strong className="text-white">{CLINIC_INFO.phone}</strong>.
              </p>
            </Card>
          </div>

          {/* Right Col: Inquiry Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 border border-slate-200/90 shadow-soft">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Send an Online Inquiry</h3>
              <p className="text-xs text-slate-500 mb-6">
                Our front office team typically responds within 2-4 business hours.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-bold text-emerald-900">Thank you for your message!</h4>
                  <p className="text-xs text-emerald-800 max-w-sm mx-auto">
                    We have received your inquiry. Our clinic coordinator will contact you shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    className="mt-2"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Your Name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priya Nair"
                    />
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. priya@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 9109265673"
                    />
                    <Input
                      label="Subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Sunday appointment query"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Your Message / Inquiry <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please let us know your requirements or medical query..."
                      className="w-full bg-white text-slate-900 text-sm rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={loading}
                    icon={Send}
                    className="w-full font-bold"
                  >
                    Submit Inquiry
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
