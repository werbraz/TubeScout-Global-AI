// ============================================
// services/authService.js
// ============================================
import { api } from './api';

export const authService = {
  register: (data) => api('/auth/register', {
    method: 'POST', body: JSON.stringify(data),
  }),

  login: (data) => api('/auth/login', {
    method: 'POST', body: JSON.stringify(data),
  }),

  getMe: () => api('/auth/me'),

  updateApiKeys: (data) => api('/auth/api-keys', {
    method: 'PUT', body: JSON.stringify(data),
  }),
};
