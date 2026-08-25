import React, { useState, useEffect } from 'react';
import { serviceService } from '../services/serviceService';
import { ServiceCard } from '../components/services/ServiceCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { Package } from 'lucide-react';

export const Services = () => {
  const [services, setServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Preventive Health', 'Cardiology', 'Gynecology', 'General Medicine', 'Pediatrics', 'Orthopedics'];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const res = await serviceService.getServices({
          category: selectedCategory === 'All' ? undefined : selectedCategory
        });
        setServices(res.services || []);
      } catch (err) {
        console.error('Failed to fetch services', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [selectedCategory]);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-widest bg-teal-100/60 px-3 py-1 rounded-full border border-teal-200">
            Health Checkup Packages
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Preventive & Diagnostic Health Packages
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Scientifically curated health screenings with certified pathologist reviews and physician consultations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-teal-800 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Package Grid */}
        {loading ? (
          <LoadingSpinner text="Loading checkup packages..." />
        ) : services.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No packages found"
            description="There are no health packages matching this category right now."
            actionText="View all packages"
            onAction={() => setSelectedCategory('All')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
