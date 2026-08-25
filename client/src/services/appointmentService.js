import api from './api';

export const appointmentService = {
  async createAppointment(appointmentData) {
    return await api.post('/appointments', appointmentData);
  },

  async trackAppointment(bookingId, identifier = '') {
    return await api.get(`/appointments/track/${bookingId}`, {
      params: { identifier }
    });
  },

  async getMyAppointments() {
    return await api.get('/appointments/my-appointments');
  },

  async submitContact(contactData) {
    return await api.post('/contact', contactData);
  }
};
