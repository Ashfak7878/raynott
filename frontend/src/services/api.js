/* =========================================================
   Frontend API Helper — Connects React to Express + MongoDB
   Default backend URL: http://localhost:5000/api
   Override with VITE_API_URL in a .env file if needed.
   ========================================================= */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export const api = {
  healthCheck: () => request('/health'),

  submitEnquiry: (payload) =>
    request('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitAdmission: (payload) =>
    request('/admissions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  trackAdmission: (applicationId) =>
    request(`/admissions/${encodeURIComponent(applicationId)}`),

  bookCampusVisit: (payload) =>
    request('/visits', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitContact: (payload) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitCareerApplication: (payload) =>
    request('/careers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
