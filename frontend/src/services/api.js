const API_BASE = import.meta.env.VITE_API_URL || '/api';
const UPLOADS_BASE = import.meta.env.VITE_UPLOADS_BASE_URL || '';

export const resolveAssetUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${UPLOADS_BASE}${url}`;
};

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const err = new Error(payload.message || 'Something went wrong.');
    err.status = response.status;
    err.details = payload.details || null;
    throw err;
  }

  return payload;
}

export const api = {
  // Public & Settings
  getSettings: () => request('/settings'),
  updateSettings: (data) =>
    request('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // Auth
  login: (data) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  getMe: () => request('/auth/me'),
  changePassword: (data) =>
    request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  forgotPassword: (data) =>
    request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  verifyResetToken: (token) => request(`/auth/verify-reset-token/${token}`),
  resetPassword: (token, data) =>
    request(`/auth/reset-password/${token}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Dashboard
  getDashboardAnalytics: () => request('/dashboard/analytics'),

  // Services
  getServices: (featured) =>
    request(`/services${featured ? '?featured=true' : ''}`),
  getAdminServices: () => request('/services/admin/all'),
  createService: (data) =>
    request('/services', { method: 'POST', body: JSON.stringify(data) }),
  updateService: (id, data) =>
    request(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: 'DELETE' }),

  // Projects
  getProjects: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/projects${query ? `?${query}` : ''}`);
  },
  getAdminProjects: () => request('/projects/admin/all'),
  getProjectBySlug: (slug) => request(`/projects/${slug}`),
  createProject: (data) =>
    request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id, data) =>
    request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),

  // Pricing
  getPricing: () => request('/pricing'),
  getAdminPricing: () => request('/pricing/admin/all'),
  createPricing: (data) =>
    request('/pricing', { method: 'POST', body: JSON.stringify(data) }),
  updatePricing: (id, data) =>
    request(`/pricing/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePricing: (id) => request(`/pricing/${id}`, { method: 'DELETE' }),

  // Testimonials
  getTestimonials: (featured) =>
    request(`/testimonials${featured ? '?featured=true' : ''}`),
  getAdminTestimonials: () => request('/testimonials/admin/all'),
  createTestimonial: (data) =>
    request('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  updateTestimonial: (id, data) =>
    request(`/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteTestimonial: (id) =>
    request(`/testimonials/${id}`, { method: 'DELETE' }),

  // Blogs
  getBlogs: (category) =>
    request(
      `/blogs${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`
    ),
  getAdminBlogs: () => request('/blogs/admin/all'),
  getBlogBySlug: (slug) => request(`/blogs/${slug}`),
  createBlog: (data) =>
    request('/blogs', { method: 'POST', body: JSON.stringify(data) }),
  updateBlog: (id, data) =>
    request(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBlog: (id) => request(`/blogs/${id}`, { method: 'DELETE' }),

  // Enquiries
  submitEnquiry: (data) =>
    request('/enquiries', { method: 'POST', body: JSON.stringify(data) }),
  getAdminEnquiries: (status) =>
    request(
      `/enquiries/admin/all${status && status !== 'all' ? `?status=${status}` : ''}`
    ),
  updateEnquiry: (id, data) =>
    request(`/enquiries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteEnquiry: (id) => request(`/enquiries/${id}`, { method: 'DELETE' }),

  // Media
  getAdminMedia: () => request('/media'),
  uploadMedia: (file, altText = '') => {
    const formData = new FormData();
    formData.append('image', file);
    if (altText) formData.append('altText', altText);
    return request('/media/upload', { method: 'POST', body: formData });
  },
  uploadVideo: (file, altText = '') => {
    const formData = new FormData();
    formData.append('video', file);
    if (altText) formData.append('altText', altText);
    return request('/media/upload-video', { method: 'POST', body: formData });
  },
  deleteMedia: (id) => request(`/media/${id}`, { method: 'DELETE' }),
};

