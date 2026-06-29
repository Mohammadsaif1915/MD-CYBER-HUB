/* src/services/api.js */
import * as store from '../utils/dataStore';

const API_URL = import.meta.env.VITE_API_URL || '';

// Simulated latency delay helper
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  // ── Categories ────────────────────────────────────────────────────────────
  getCategories: async () => {
    await delay(150);
    return store.getCategories();
  },

  addCategory: async (category) => {
    await delay(300);
    return store.addCategory(category);
  },

  updateCategory: async (id, updates) => {
    await delay(300);
    return store.updateCategory(id, updates);
  },

  deleteCategory: async (id) => {
    await delay(300);
    store.deleteCategory(id);
    return { success: true };
  },

  // ── Services ──────────────────────────────────────────────────────────────
  getServices: async () => {
    await delay(200);
    return store.getServices();
  },

  getServiceBySlug: async (slug) => {
    await delay(150);
    const service = store.getServiceBySlug(slug);
    if (!service) throw new Error('Service not found');
    return service;
  },

  addService: async (service) => {
    await delay(300);
    return store.addService(service);
  },

  updateService: async (id, updates) => {
    await delay(300);
    return store.updateService(id, updates);
  },

  deleteService: async (id) => {
    await delay(300);
    store.deleteService(id);
    return { success: true };
  },

  // ── Reviews (Backend Integration) ─────────────────────────────────────────
  getReviews: async () => {
    try {
      const response = await fetch(`${API_URL}/api/reviews`);
      if (!response.ok) throw new Error('Failed to fetch reviews');
      return await response.json();
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return store.getReviews(); // Fallback
    }
  },

  submitReview: async (reviewData) => {
    try {
      const response = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData),
      });
      if (!response.ok) throw new Error('Failed to submit review');
      return await response.json();
    } catch (error) {
      console.error('Error submitting review:', error);
      throw error;
    }
  },

  deleteReview: async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/reviews/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete review');
      return await response.json();
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  },

  // ── FAQ ───────────────────────────────────────────────────────────────────
  getFaqs: async () => {
    await delay(150);
    return store.getFaqs();
  },

  // ── Contact / Enquiry (Backend Integration) ───────────────────────────────
  submitEnquiry: async (enquiryData) => {
    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryData),
      });
      if (!response.ok) throw new Error('Failed to submit enquiry');
      return await response.json();
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      throw error;
    }
  },

  updateEnquiryStatus: async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/api/enquiries/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update status');
      return await response.json();
    } catch (error) {
      console.error('Error updating status:', error);
      throw error;
    }
  },

  deleteEnquiry: async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/enquiries/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete enquiry');
      return await response.json();
    } catch (error) {
      console.error('Error deleting enquiry:', error);
      throw error;
    }
  },

  // ── Admin Auth ────────────────────────────────────────────────────────────
  adminLogin: async (username, password) => {
    await delay(800);
    if (username === 'MDCYBERHUB15' && password === 'Mdsaif@z6') {
      return {
        success: true,
        token: 'mock-jwt-token-mdcyberhub-secure',
        user: { name: 'MD Cyber Hub Admin', role: 'owner' },
      };
    }
    throw new Error('Invalid credentials. Access denied.');
  },

  // ── Admin Stats ───────────────────────────────────────────────────────────
  getAdminStats: async () => {
    await delay(200);
    const services = store.getServices();
    const categories = store.getCategories();
    const reviews = store.getReviews();
    let enquiries = [];
    try {
      enquiries = await api.getEnquiries();
    } catch (e) {
      enquiries = store.getEnquiries();
    }
    const avgRating =
      reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : '0.0';
    const pendingCount = enquiries.filter((e) => e.status === 'pending').length;
    return {
      totalServices: services.length,
      totalCategories: categories.length,
      pendingEnquiries: enquiries.length ? enquiries.filter((e) => e.status === 'pending').length : pendingCount, // using fallback or real data length
      totalEnquiries: enquiries.length,
      averageRating: parseFloat(avgRating),
    };
  },

  getEnquiries: async () => {
    try {
      const response = await fetch(`${API_URL}/api/enquiries`);
      if (!response.ok) throw new Error('Failed to fetch enquiries');
      return await response.json();
    } catch (error) {
      console.error('Error fetching enquiries:', error);
      // Fallback to local store if backend is down
      return store.getEnquiries();
    }
  },

  // ── Dev utility ───────────────────────────────────────────────────────────
  resetData: async () => {
    store.resetToDefaults();
    return { success: true };
  },
};
