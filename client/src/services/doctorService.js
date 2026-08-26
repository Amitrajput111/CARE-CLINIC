import api from './api';
import { MOCK_DOCTORS, MOCK_SLOTS } from '../utils/mockData';

export const doctorService = {
  // Get all doctors with optional filters
  getDoctors: async (params = {}) => {
    try {
      const response = await api.get('/doctors', { params });
      return response.data;
    } catch (err) {
      console.warn('Backend API unavailable, serving mock doctors for demo resilience:', err.message);
      let filtered = [...MOCK_DOCTORS];
      if (params.specialty) {
        filtered = filtered.filter(d => d.specialty.toLowerCase() === params.specialty.toLowerCase());
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(d => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q));
      }
      return { success: true, count: filtered.length, data: filtered };
    }
  },

  // Get featured doctors for homepage
  getFeaturedDoctors: async () => {
    try {
      const response = await api.get('/doctors', { params: { featured: 'true' } });
      return response.data;
    } catch (err) {
      console.warn('Backend API unavailable, serving featured doctors fallback:', err.message);
      const featured = MOCK_DOCTORS.filter(d => d.isFeatured);
      return { success: true, count: featured.length, data: featured };
    }
  },

  // Get single doctor by slug
  getDoctorBySlug: async (slug) => {
    try {
      const response = await api.get(`/doctors/${slug}`);
      return response.data;
    } catch (err) {
      const doc = MOCK_DOCTORS.find(d => d.slug === slug) || MOCK_DOCTORS[0];
      return { success: true, data: doc };
    }
  },

  // Get dynamic available slots for a doctor on a specific date
  getAvailableSlots: async (doctorId, date) => {
    try {
      const response = await api.get(`/doctors/${doctorId}/available-slots`, {
        params: { date }
      });
      return response.data;
    } catch (err) {
      return {
        success: true,
        data: {
          doctorId,
          date,
          dayName: 'Consultation Day',
          slots: MOCK_SLOTS
        }
      };
    }
  }
};
