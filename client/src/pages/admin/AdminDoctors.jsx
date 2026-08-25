import React, { useState, useEffect } from 'react';
import { Users, Plus, Edit, Trash2, CheckCircle, Star } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { doctorService } from '../../services/doctorService';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatCurrencyINR } from '../../utils/formatters';

export const AdminDoctors = () => {
  const { addToast } = useToast();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    specialty: 'Cardiology',
    qualification: '',
    experienceYears: 10,
    bio: '',
    consultationFee: 800,
    opdRoom: 'OPD Suite 101, 1st Floor',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
  });

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await doctorService.getDoctors();
      setDoctors(res.doctors || []);
    } catch (err) {
      addToast('Failed to fetch doctors list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const openAddModal = () => {
    setEditingDoctor(null);
    setFormData({
      name: '',
      specialty: 'Cardiology',
      qualification: '',
      experienceYears: 10,
      bio: '',
      consultationFee: 800,
      opdRoom: 'OPD Suite 101, 1st Floor',
      isFeatured: false,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
    });
    setModalOpen(true);
  };

  const openEditModal = (doc) => {
    setEditingDoctor(doc);
    setFormData({
      name: doc.name,
      specialty: doc.specialty,
      qualification: doc.qualification,
      experienceYears: doc.experienceYears,
      bio: doc.bio,
      consultationFee: doc.consultationFee,
      opdRoom: doc.opdRoom,
      isFeatured: doc.isFeatured,
      image: doc.image
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingDoctor) {
        await adminService.updateDoctor(editingDoctor._id, formData);
        addToast('Doctor details updated successfully.', 'success');
      } else {
        await adminService.createDoctor({
          ...formData,
          languages: ['English', 'Hindi', 'Kannada'],
          availability: [
            { dayOfWeek: 1, dayName: 'Monday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM'] },
            { dayOfWeek: 2, dayName: 'Tuesday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM'] },
            { dayOfWeek: 3, dayName: 'Wednesday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM'] },
            { dayOfWeek: 4, dayName: 'Thursday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM'] },
            { dayOfWeek: 5, dayName: 'Friday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM'] }
          ]
        });
        addToast('Doctor profile created successfully.', 'success');
      }
      setModalOpen(false);
      fetchDoctors();
    } catch (err) {
      addToast(err.message || 'Failed to save doctor record', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to deactivate this doctor from active OPD roster?')) {
      try {
        await adminService.deleteDoctor(id);
        addToast('Doctor deactivated', 'success');
        fetchDoctors();
      } catch (err) {
        addToast('Failed to deactivate doctor', 'error');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Doctors Directory Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage clinical profiles, consultation fees, and OPD suite allocations.
          </p>
        </div>

        <Button variant="primary" size="sm" icon={Plus} onClick={openAddModal}>
          Add New Consultant
        </Button>
      </div>

      {/* Grid of Doctors */}
      {loading ? (
        <LoadingSpinner text="Fetching clinical faculty..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <Card key={doc._id} className="p-5 border border-slate-200 shadow-soft flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-3.5 items-start">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full">
                      {doc.specialty}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 truncate mt-1">{doc.name}</h3>
                    <p className="text-xs text-slate-500 truncate">{doc.qualification}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>Fee: <strong className="text-slate-900">{formatCurrencyINR(doc.consultationFee)}</strong></span>
                  <span>{doc.experienceYears}+ Years</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 mt-4">
                <Button variant="outline" size="sm" icon={Edit} onClick={() => openEditModal(doc)}>
                  Edit
                </Button>
                <button
                  onClick={() => handleDelete(doc._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition"
                  title="Deactivate Doctor"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingDoctor ? 'Edit Doctor Record' : 'Add New Consultant'}
        subtitle="Manage OPD profile and credentials"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <Input
            label="Doctor Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Dr. Kavita Raman"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
              >
                <option value="Cardiology">Cardiology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Gynecology">Gynecology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Dermatology">Dermatology</option>
                <option value="General Medicine">General Medicine</option>
              </select>
            </div>

            <Input
              label="Consultation Fee (₹)"
              type="number"
              required
              value={formData.consultationFee}
              onChange={(e) => setFormData({ ...formData, consultationFee: Number(e.target.value) })}
            />
          </div>

          <Input
            label="Qualifications & Degrees"
            required
            value={formData.qualification}
            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
            placeholder="e.g. MBBS, MD (Medicine), DM (Cardiology)"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Experience (Years)"
              type="number"
              value={formData.experienceYears}
              onChange={(e) => setFormData({ ...formData, experienceYears: Number(e.target.value) })}
            />
            <Input
              label="OPD Consultation Suite"
              value={formData.opdRoom}
              onChange={(e) => setFormData({ ...formData, opdRoom: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Clinical Bio</label>
            <textarea
              rows="3"
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs"
              placeholder="Clinical focus and expertise summary..."
            ></textarea>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isFeatured"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="rounded text-teal-800 focus:ring-teal-600"
            />
            <label htmlFor="isFeatured" className="text-xs font-semibold text-slate-700">
              Highlight on Homepage Featured Faculty
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Doctor Record
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
