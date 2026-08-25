import React, { useState } from 'react';
import { Star, Quote, CheckCircle, ThumbsUp, MessageSquarePlus, User, Heart, Sparkles } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { useToast } from '../../context/ToastContext';

export const PatientTestimonials = () => {
  const { addToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const [reviewForm, setReviewForm] = useState({
    name: '',
    department: 'Cardiology',
    doctorName: 'Dr. Arjun Rampal Varma',
    rating: 5,
    comment: ''
  });

  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: 'Nandini Krishnamurthy',
      location: 'Indiranagar, Bengaluru',
      specialtyVisited: 'Cardiology',
      doctorName: 'Dr. Arjun Rampal Varma',
      rating: 5,
      date: 'Visited Aug 2026',
      headline: 'Zero wait time and very thorough doctor consultation!',
      comment:
        'Booking an appointment online took 30 seconds. I arrived 5 minutes early and was called into Dr. Arjun’s room right on schedule! He took 30 minutes to review my ECG and stress test without rushing. The entire clinic is spotless, peaceful, and polite.',
      verified: true,
      helpfulCount: 28
    },
    {
      id: 2,
      name: 'Aakash Verma',
      location: 'Koramangala, Bengaluru',
      specialtyVisited: 'Preventive Health',
      doctorName: 'Dr. K. N. Venkatesh',
      rating: 5,
      date: 'Visited Aug 2026',
      headline: 'Executive Health Checkup was fast, painless, and professional.',
      comment:
        'Got the Executive Health Checkup done on Saturday morning. Phlebotomy was completely painless, digital X-ray took 5 minutes, and all reports were emailed to me by 4 PM. Unmatched service quality and great value.',
      verified: true,
      helpfulCount: 19
    },
    {
      id: 3,
      name: 'Priyanka & Rajesh Shenoy',
      location: 'Whitefield, Bengaluru',
      specialtyVisited: 'Pediatrics',
      doctorName: 'Dr. Sunita Deshmukh',
      rating: 5,
      date: 'Visited Jul 2026',
      headline: 'Best pediatrician in Bengaluru for babies & milestone care.',
      comment:
        'Dr. Sunita is simply wonderful with children. She addressed all our new-parent anxieties about milestone vaccination side effects with so much patience and clarity. CARE CLINIC has become our family’s go-to clinic.',
      verified: true,
      helpfulCount: 34
    },
    {
      id: 4,
      name: 'Geetha Swamy',
      location: 'HAL Stage 2, Bengaluru',
      specialtyVisited: 'Gynecology',
      doctorName: 'Dr. Rajeshwari Swaminathan',
      rating: 5,
      date: 'Visited Aug 2026',
      headline: 'Compassionate women health care with complete privacy.',
      comment:
        'Dr. Rajeshwari took time to explain my PCOS ultrasound results and gave a simple, sustainable lifestyle roadmap rather than just writing heavy medicines. Very clean ultrasound suite and gentle nursing staff.',
      verified: true,
      helpfulCount: 22
    },
    {
      id: 5,
      name: 'Col. K. R. Nambiar (Retd.)',
      location: 'Domlur, Bengaluru',
      specialtyVisited: 'Orthopedics',
      doctorName: 'Dr. Vikramaditya Sen',
      rating: 5,
      date: 'Visited Jul 2026',
      headline: 'Relieved my severe knee pain with honest orthopedic advice.',
      comment:
        'Dr. Sen did not jump into recommending immediate surgery. Instead, he prescribed targeted physiotherapy, gait correction, and mild medication which helped me walk comfortably again within two weeks.',
      verified: true,
      helpfulCount: 17
    }
  ]);

  const handleHelpful = (id) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, helpfulCount: t.helpfulCount + 1 } : t))
    );
    addToast('Thank you for your feedback!', 'success');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.comment) {
      addToast('Please fill in your name and review feedback.', 'error');
      return;
    }

    const newRev = {
      id: Date.now(),
      name: reviewForm.name,
      location: 'Bengaluru',
      specialtyVisited: reviewForm.department,
      doctorName: reviewForm.doctorName,
      rating: Number(reviewForm.rating),
      date: 'Just now',
      headline: 'Verified Patient Feedback',
      comment: reviewForm.comment,
      verified: true,
      helpfulCount: 1
    };

    setTestimonials([newRev, ...testimonials]);
    addToast('Thank you! Your verified patient review has been posted.', 'success');
    setModalOpen(false);
    setReviewForm({
      name: '',
      department: 'Cardiology',
      doctorName: 'Dr. Arjun Rampal Varma',
      rating: 5,
      comment: ''
    });
  };

  const departments = ['All', 'Cardiology', 'Pediatrics', 'Gynecology', 'Orthopedics', 'Preventive Health'];

  const filteredTestimonials = testimonials.filter((t) => {
    if (activeFilter === 'All') return true;
    return t.specialtyVisited.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
              Patient Experiences & Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Why Patients Recommend CARE CLINIC
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Genuine feedback from 35,000+ verified consultations. Read their stories or share your experience.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="md"
              icon={MessageSquarePlus}
              onClick={() => setModalOpen(true)}
              className="font-bold shadow-sm"
            >
              Write a Patient Review
            </Button>
          </div>
        </div>

        {/* Rating Breakdown Strip */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
          <div className="text-center sm:text-left sm:border-r border-slate-200 sm:pr-6">
            <div className="text-4xl font-black text-slate-900">4.95 / 5.0</div>
            <div className="flex justify-center sm:justify-start text-amber-400 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Based on 3,500+ verified patient ratings
            </p>
          </div>

          <div className="space-y-1.5 sm:border-r border-slate-200 sm:pr-6 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-24 shrink-0">Doctor Care:</span>
              <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-2 rounded-full w-[99%]"></div>
              </div>
              <span className="text-emerald-700 font-bold">99%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-24 shrink-0">Zero Wait Time:</span>
              <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-teal-700 h-2 rounded-full w-[97%]"></div>
              </div>
              <span className="text-teal-800 font-bold">97%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-24 shrink-0">Cleanliness:</span>
              <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-2 rounded-full w-[99%]"></div>
              </div>
              <span className="text-emerald-700 font-bold">99%</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-2">
              <Sparkles className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-900">98.8% Recommendation Rate</p>
            <p className="text-[11px] text-slate-500">Patients who would refer friends & family</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Filter:</span>
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveFilter(dept)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                activeFilter === dept
                  ? 'bg-teal-800 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => (
            <Card
              key={item.id}
              hoverEffect
              className="p-6 flex flex-col justify-between border border-slate-200/90 shadow-soft group hover:border-teal-400 transition-all duration-300"
            >
              <div className="space-y-3">
                {/* Rating & Header */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">{item.date}</span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  "{item.headline}"
                </h4>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{item.name}</h5>
                    <p className="text-[11px] text-slate-400">{item.location}</p>
                  </div>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle className="w-3 h-3" />
                      Verified Patient
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 text-slate-500">
                  <span className="font-semibold text-teal-800">
                    Dept: {item.specialtyVisited}
                  </span>
                  <button
                    onClick={() => handleHelpful(item.id)}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-teal-700 transition"
                    title="Mark review as helpful"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>Helpful ({item.helpfulCount})</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Share Your Clinic Experience"
        subtitle="Your feedback helps us continuously elevate patient care standards."
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
          <Input
            label="Your Full Name"
            required
            value={reviewForm.name}
            onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
            placeholder="e.g. Ramesh Chandra"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Specialty Visited</label>
              <select
                value={reviewForm.department}
                onChange={(e) => setReviewForm({ ...reviewForm, department: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
              >
                <option value="Cardiology">Cardiology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Gynecology">Gynecology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Dermatology">Dermatology</option>
                <option value="General Medicine">General Medicine</option>
                <option value="Preventive Health">Preventive Health Checkup</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
              >
                <option value="5">⭐⭐⭐⭐⭐ (5/5 Excellent)</option>
                <option value="4">⭐⭐⭐⭐ (4/5 Very Good)</option>
                <option value="3">⭐⭐⭐ (3/5 Good)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Your Review & Feedback <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="4"
              required
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              placeholder="Tell us about the doctor consultation, waiting time, staff behavior, and clinic facilities..."
              className="w-full bg-white border border-slate-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-teal-600 focus:outline-none"
            ></textarea>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" className="font-bold">
              Submit Verified Review
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
};
