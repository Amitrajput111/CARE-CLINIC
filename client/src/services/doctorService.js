import api from './api';

export const doctorService = {
  async getDoctors(params = {}) {
    return await api.get('/doctors', { params });
  },

  async getDoctorBySlug(slug) {
    return await api.get(`/doctors/${slug}`);
  },

  async getAvailableSlots(doctorId, date) {
    return await api.get(`/doctors/${doctorId}/available-slots`, {
      params: { date }
    });
  }
};
