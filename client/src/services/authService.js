import api from './api';

export const authService = {
  async register(userData) {
    const data = await api.post('/auth/register', userData);
    if (data.token) {
      localStorage.setItem('care_clinic_token', data.token);
      localStorage.setItem('care_clinic_user', JSON.stringify(data.user));
    }
    return data;
  },

  async login(credentials) {
    const data = await api.post('/auth/login', credentials);
    if (data.token) {
      localStorage.setItem('care_clinic_token', data.token);
      localStorage.setItem('care_clinic_user', JSON.stringify(data.user));
    }
    return data;
  },

  async getMe() {
    return await api.get('/auth/me');
  },

  logout() {
    localStorage.removeItem('care_clinic_token');
    localStorage.removeItem('care_clinic_user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('care_clinic_user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem('care_clinic_token');
  }
};
