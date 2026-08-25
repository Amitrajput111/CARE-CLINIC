import api from './api';

export const serviceService = {
  async getServices(params = {}) {
    return await api.get('/services', { params });
  },

  async getServiceBySlug(slug) {
    return await api.get(`/services/${slug}`);
  }
};
