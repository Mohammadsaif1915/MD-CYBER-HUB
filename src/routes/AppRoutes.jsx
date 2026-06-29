/* src/routes/AppRoutes.jsx */
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import RootLayout from '../layouts/RootLayout/RootLayout';
import AdminLayout from '../layouts/AdminLayout/AdminLayout';

// Public Pages
import Home from '../pages/Home/Home';
import Services from '../pages/Services/Services';
import ServiceDetail from '../pages/ServiceDetail/ServiceDetail';
import About from '../pages/About/About';
import Reviews from '../pages/Reviews/Reviews';
import FAQ from '../pages/FAQ/FAQ';
import Contact from '../pages/Contact/Contact';
import NotFound from '../pages/NotFound/NotFound';

// Admin Pages
import AdminLogin from '../pages/Admin/AdminLogin';
import AdminDashboard from '../pages/Admin/AdminDashboard';
import AdminServices from '../pages/Admin/AdminServices';
import AdminCategories from '../pages/Admin/AdminCategories';
import AdminEnquiries from '../pages/Admin/AdminEnquiries';
import AdminReviews from '../pages/Admin/AdminReviews';
import AdminSettings from '../pages/Admin/AdminSettings';

const AppRoutes = () => {
  // Simple check for authentication
  const isAdminAuthenticated = () => {
    return !!localStorage.getItem('adminToken');
  };

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    return isAdminAuthenticated() ? children : <Navigate to="/admin" replace />;
  };

  // Redirect authenticated admins away from the login page
  const GuestRoute = ({ children }) => {
    return isAdminAuthenticated() ? <Navigate to="/admin/dashboard" replace /> : children;
  };

  return (
    <Routes>
      {/* Public Pages Layout */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="about" element={<About />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="contact" element={<Contact />} />
        {/* Fallback public 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin Panel Gateway — hidden from UI, accessible by URL only */}
      <Route
        path="/admin"
        element={
          <GuestRoute>
            <AdminLogin />
          </GuestRoute>
        }
      />

      {/* Admin Panel Pages Layout (Protected) */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
