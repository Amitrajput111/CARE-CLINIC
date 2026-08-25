import api from './api';

export const adminService = {
  async getStats() {
    return await api.get('/admin/stats');
  },

  async getAppointments(params = {}) {
    return await api.get('/admin/appointments', { params });
  },

  async updateAppointmentStatus(id, data) {
    return await api.patch(`/admin/appointments/${id}/status`, data);
  },

  async createDoctor(doctorData) {
    return await api.post('/admin/doctors', doctorData);
  },

  async updateDoctor(id, doctorData) {
    return await api.put(`/admin/doctors/${id}`, doctorData);
  },

  async deleteDoctor(id) {
    return await api.delete(`/admin/doctors/${id}`);
  },

  async createService(serviceData) {
    return await api.post('/admin/services', serviceData);
  },

  async updateService(id, serviceData) {
    return await api.put(`/admin/services/${id}`, serviceData);
  },

  async getMessages() {
    return await api.get('/admin/messages');
  },

  async updateMessageStatus(id, status) {
    return await api.patch(`/admin/messages/${id}/status`, { status });
  }
};
