/* src/utils/dataStore.js
 * localStorage-backed data store.
 * Acts as the single source of truth for services and categories.
 * Initialises from mockData.js on first ever load.
 * Version key: bump DATA_VERSION whenever mockData changes to force a re-seed.
 */

import {
  mockCategories,
  mockServices,
  mockTestimonials,
  mockFaqs
} from './mockData';

const DATA_VERSION = '2'; // bump this whenever mockData.js content changes

const KEYS = {
  CATEGORIES: 'mdch_categories',
  SERVICES: 'mdch_services',
  REVIEWS: 'mdch_reviews',
  FAQS: 'mdch_faqs',
  ENQUIRIES: 'mdch_enquiries',
  DATA_VERSION: 'mdch_data_version',
};

// ─── helpers ─────────────────────────────────────────────────────────────────

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const save = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Strip React component icons before saving (they're not serialisable)
const stripIcon = (obj) => {
  const { icon, ...rest } = obj;
  return rest;
};

// ─── initialise once ─────────────────────────────────────────────────────────

const defaultEnquiries = [
  { id: 'ENQ-9812', name: 'Rohan Sen', email: 'rohan@gmail.com', phone: '+919988776655', service: 'New PAN Card', message: 'I need to apply for PAN, please call back.', status: 'pending', date: '2026-06-28' },
  { id: 'ENQ-9781', name: 'Tanmoy Roy', email: 'tanmoy@yahoo.com', phone: '+918877665544', service: 'Passport Application Assistant', message: 'Urgent tatkaal appointment needed.', status: 'pending', date: '2026-06-27' },
  { id: 'ENQ-9562', name: 'Megha Shaw', email: 'megha@outlook.com', phone: '+917766554433', service: 'ITR Filing', message: 'Form 16 ready, want to file tax return.', status: 'completed', date: '2026-06-25' },
];

const init = () => {
  // If data version doesn't match, wipe and re-seed from mock data
  const storedVersion = localStorage.getItem(KEYS.DATA_VERSION);
  if (storedVersion !== DATA_VERSION) {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  }

  if (!load(KEYS.CATEGORIES)) {
    save(KEYS.CATEGORIES, mockCategories.map(stripIcon));
  }
  if (!load(KEYS.SERVICES)) {
    save(KEYS.SERVICES, mockServices.map(stripIcon));
  }
  if (!load(KEYS.REVIEWS)) {
    save(KEYS.REVIEWS, mockTestimonials);
  }
  if (!load(KEYS.FAQS)) {
    save(KEYS.FAQS, mockFaqs);
  }
  if (!load(KEYS.ENQUIRIES)) {
    save(KEYS.ENQUIRIES, defaultEnquiries);
  }

  // Mark the current version as seeded
  localStorage.setItem(KEYS.DATA_VERSION, DATA_VERSION);
};

init();

// ─── icon map (so categories still display icons on the frontend) ─────────────
import {
  FaIdCard,
  FaFileAlt,
  FaUniversity,
  FaPlane,
  FaBolt,
  FaGraduationCap,
  FaTools,
  FaHospital,
  FaMobileAlt,
  FaShoppingCart,
  FaStar,
  FaHome,
  FaHeartbeat,
  FaHardHat,
  FaLightbulb,
  FaLaptop,
} from 'react-icons/fa';

export const ICON_MAP = {
  FaIdCard,
  FaFileAlt,
  FaUniversity,
  FaPlane,
  FaBolt,
  FaGraduationCap,
  FaTools,
  FaHospital,
  FaMobileAlt,
  FaShoppingCart,
  FaStar,
  FaHome,
  FaHeartbeat,
  FaHardHat,
  FaLightbulb,
  FaLaptop,
};

export const ICON_OPTIONS = Object.keys(ICON_MAP);

// Attach the live React component back onto a category object
const hydrateCategory = (cat) => ({
  ...cat,
  icon: ICON_MAP[cat.iconKey] || FaStar,
});

// ─── CATEGORIES ──────────────────────────────────────────────────────────────

export const getCategories = () => {
  const cats = load(KEYS.CATEGORIES) || [];
  return cats.map(hydrateCategory);
};

export const addCategory = (category) => {
  const cats = load(KEYS.CATEGORIES) || [];
  const newCat = {
    ...category,
    id: category.id || `cat-${Date.now()}`,
    serviceCount: 0,
  };
  cats.push(stripIcon(newCat));
  save(KEYS.CATEGORIES, cats);
  return hydrateCategory(newCat);
};

export const updateCategory = (id, updates) => {
  const cats = load(KEYS.CATEGORIES) || [];
  const idx = cats.findIndex((c) => c.id === id);
  if (idx === -1) throw new Error('Category not found');
  cats[idx] = { ...cats[idx], ...stripIcon(updates) };
  save(KEYS.CATEGORIES, cats);
  return hydrateCategory(cats[idx]);
};

export const deleteCategory = (id) => {
  let cats = load(KEYS.CATEGORIES) || [];
  cats = cats.filter((c) => c.id !== id);
  save(KEYS.CATEGORIES, cats);
  // Also delete all services belonging to this category
  let services = load(KEYS.SERVICES) || [];
  services = services.filter((s) => s.categoryId !== id);
  save(KEYS.SERVICES, services);
};

// ─── SERVICES ────────────────────────────────────────────────────────────────

export const getServices = () => load(KEYS.SERVICES) || [];

export const getServiceBySlug = (slug) => {
  const services = load(KEYS.SERVICES) || [];
  return services.find((s) => s.slug === slug) || null;
};

export const addService = (service) => {
  const services = load(KEYS.SERVICES) || [];
  const slug = service.slug || service.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const newService = {
    ...service,
    id: service.id || slug,
    slug,
    documentsRequired: service.documentsRequired || [],
    steps: service.steps || [],
    faq: service.faq || [],
  };
  services.push(newService);
  save(KEYS.SERVICES, services);
  // Bump service count on parent category
  _bumpCategoryCount(service.categoryId, +1);
  return newService;
};

export const updateService = (id, updates) => {
  const services = load(KEYS.SERVICES) || [];
  const idx = services.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error('Service not found');
  const oldCatId = services[idx].categoryId;
  services[idx] = { ...services[idx], ...updates };
  save(KEYS.SERVICES, services);
  // If category changed, update counts
  if (updates.categoryId && updates.categoryId !== oldCatId) {
    _bumpCategoryCount(oldCatId, -1);
    _bumpCategoryCount(updates.categoryId, +1);
  }
  return services[idx];
};

export const deleteService = (id) => {
  let services = load(KEYS.SERVICES) || [];
  const target = services.find((s) => s.id === id);
  services = services.filter((s) => s.id !== id);
  save(KEYS.SERVICES, services);
  if (target) _bumpCategoryCount(target.categoryId, -1);
};

// ─── REVIEWS ─────────────────────────────────────────────────────────────────

export const getReviews = () => load(KEYS.REVIEWS) || [];

export const addReview = (review) => {
  const reviews = load(KEYS.REVIEWS) || [];
  const newReview = { ...review, id: Date.now() };
  reviews.push(newReview);
  save(KEYS.REVIEWS, reviews);
  return newReview;
};

export const deleteReview = (id) => {
  let reviews = load(KEYS.REVIEWS) || [];
  reviews = reviews.filter((r) => r.id !== id);
  save(KEYS.REVIEWS, reviews);
};

// ─── FAQS ────────────────────────────────────────────────────────────────────

export const getFaqs = () => load(KEYS.FAQS) || [];

// ─── internal helpers ────────────────────────────────────────────────────────

const _bumpCategoryCount = (categoryId, delta) => {
  const cats = load(KEYS.CATEGORIES) || [];
  const idx = cats.findIndex((c) => c.id === categoryId);
  if (idx !== -1) {
    cats[idx].serviceCount = Math.max(0, (cats[idx].serviceCount || 0) + delta);
    save(KEYS.CATEGORIES, cats);
  }
};

// ─── ENQUIRIES ───────────────────────────────────────────────────────────────

export const getEnquiries = () => load(KEYS.ENQUIRIES) || defaultEnquiries;

export const addEnquiry = (enquiry) => {
  const enquiries = load(KEYS.ENQUIRIES) || [];
  const newEnquiry = { ...enquiry, id: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`, status: 'pending', date: new Date().toISOString().slice(0, 10) };
  enquiries.unshift(newEnquiry);
  save(KEYS.ENQUIRIES, enquiries);
  return newEnquiry;
};

export const updateEnquiryStatus = (id, status) => {
  const enquiries = load(KEYS.ENQUIRIES) || [];
  const idx = enquiries.findIndex((e) => e.id === id);
  if (idx !== -1) {
    enquiries[idx] = { ...enquiries[idx], status };
    save(KEYS.ENQUIRIES, enquiries);
    return enquiries[idx];
  }
  return null;
};

export const deleteEnquiry = (id) => {
  let enquiries = load(KEYS.ENQUIRIES) || [];
  enquiries = enquiries.filter((e) => e.id !== id);
  save(KEYS.ENQUIRIES, enquiries);
};

// ─── reset to defaults (useful for dev) ──────────────────────────────────────
export const resetToDefaults = () => {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  init();
};
