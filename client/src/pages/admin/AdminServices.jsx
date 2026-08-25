import React, { useState, useEffect } from 'react';
import { Package, Plus, Edit, Clock, IndianRupee } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { serviceService } from '../../services/serviceService';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatCurrencyINR } from '../../utils/formatters';

export const AdminServices = () => {
  const { addToast } = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Preventive Health',
    shortDescription: '',
    description: '',
    price: 1999,
    durationMinutes: 45,
    isPopular: false,
    featuresText: ''
  });

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await serviceService.getServices();
      setServices(res.services || []);
    } catch (err) {
      addToast('Failed to fetch services', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openAddModal = () => {
    setEditingService(null);
    setFormData({
      name: '',
      category: 'Preventive Health',
      shortDescription: '',
      description: '',
      price: 1999,
      durationMinutes: 45,
      isPopular: false,
      featuresText: 'Complete Hemogram\nLipid Profile\nLiver Function Test\nPhysician Review'
    });
    setModalOpen(true);
  };

  const openEditModal = (srv) => {
    setEditingService(srv);
    setFormData({
      name: srv.name,
      category: srv.category,
      shortDescription: srv.shortDescription,
      description: srv.description,
      price: srv.price,
      durationMinutes: srv.durationMinutes,
      isPopular: srv.isPopular,
      featuresText: srv.features ? srv.features.join('\n') : ''
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const features = formData.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        name: formData.name,
        category: formData.category,
        shortDescription: formData.shortDescription,
        description: formData.description,
        price: Number(formData.price),
        durationMinutes: Number(formData.durationMinutes),
        isPopular: formData.isPopular,
        features
      };

      if (editingService) {
        await adminService.updateService(editingService._id, payload);
        addToast('Service package updated successfully', 'success');
      } else {
        await adminService.createService(payload);
        addToast('Service package created successfully', 'success');
      }
      setModalOpen(false);
      fetchServices();
    } catch (err) {
      addToast(err.message || 'Failed to save package', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Health Checkup Packages
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configure diagnostic bundles, pricing, and turnaround parameters.
          </p>
        </div>

        <Button variant="primary" size="sm" icon={Plus} onClick={openAddModal}>
          Create New Package
        </Button>
      </div>

      {loading ? (
        <LoadingSpinner text="Fetching packages..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => (
            <Card key={srv._id} className="p-5 border border-slate-200 shadow-soft flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                    {srv.category}
                  </span>
                  {srv.isPopular && (
                    <span className="text-[10px] font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                      ★ Popular
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900">{srv.name}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{srv.shortDescription}</p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-bold text-slate-900 text-sm">{formatCurrencyINR(srv.price)}</span>
                  <span>{srv.durationMinutes} mins</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2 mt-4">
                <Button variant="outline" size="sm" icon={Edit} onClick={() => openEditModal(srv)}>
                  Edit Package
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Health Package' : 'Create New Health Package'}
        subtitle="Manage inclusions and package pricing"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <Input
            label="Package Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Master Diabetic Health Screen"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
              >
                <option value="Preventive Health">Preventive Health</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Gynecology">Gynecology</option>
                <option value="General Medicine">General Medicine</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Orthopedics">Orthopedics</option>
              </select>
            </div>

            <Input
              label="Price (₹)"
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            />
          </div>

          <Input
            label="Short Summary"
            required
            value={formData.shortDescription}
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
            placeholder="One-line summary of what the test covers..."
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Description</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Included Tests / Parameters (One per line)
            </label>
            <textarea
              rows="4"
              value={formData.featuresText}
              onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs font-mono"
            ></textarea>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="isPopular"
              checked={formData.isPopular}
              onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
              className="rounded text-teal-800 focus:ring-teal-600"
            />
            <label htmlFor="isPopular" className="text-xs font-semibold text-slate-700">
              Badge as 'Most Popular' Package
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Package
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
