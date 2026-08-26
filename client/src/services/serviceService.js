import api from './api';
import { MOCK_SERVICES } from '../utils/mockData';

export const serviceService = {
  // Get all active services
  getServices: async () => {
    try {
      const response = await api.get('/services');
      return response.data;
    } catch (err) {
      console.warn('Backend API unavailable, serving mock services for demo resilience:', err.message);
      return { success: true, count: MOCK_SERVICES.length, data: MOCK_SERVICES };
    }
  },

  // Get single service by slug
  getServiceBySlug: async (slug) => {
    try {
      const response = await api.get(`/services/${slug}`);
      return response.data;
    } catch (err) {
      const srv = MOCK_SERVICES.find(s => s.slug === slug) || MOCK_SERVICES[0];
      return { success: true, data: srv };
    }
  }
};
