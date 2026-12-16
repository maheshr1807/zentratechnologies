import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';
import PublicLayout from './components/layout/PublicLayout';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminEnquiriesPage from './pages/admin/AdminEnquiriesPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminMediaPage from './pages/admin/AdminMediaPage';
import AdminPricingPage from './pages/admin/AdminPricingPage';
import AdminProjectsPage from './pages/admin/AdminProjectsPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminTestimonialsPage from './pages/admin/AdminTestimonialsPage';
import ForgotPasswordPage from './pages/admin/ForgotPasswordPage';
import ResetPasswordPage from './pages/admin/ResetPasswordPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import HomePage from './pages/public/HomePage';
import LegalPage from './pages/public/LegalPage';
import PortfolioPage from './pages/public/PortfolioPage';
import PricingPage from './pages/public/PricingPage';
import ServicesPage from './pages/public/ServicesPage';
import TestimonialsPage from './pages/public/TestimonialsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Website Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/projects" element={<PortfolioPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/privacy-policy"
                element={<LegalPage type="privacyPolicy" />}
              />
              <Route
                path="/terms-and-conditions"
                element={<LegalPage type="termsAndConditions" />}
              />
              <Route
                path="/copyright-policy"
                element={<LegalPage type="copyrightPolicy" />}
              />
            </Route>

            {/* Admin Auth & Password Recovery Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route
              path="/admin/forgot-password"
              element={<ForgotPasswordPage />}
            />
            <Route
              path="/admin/reset-password/:token"
              element={<ResetPasswordPage />}
            />

            {/* Protected Admin Dashboard Routes */}
            <Route element={<ProtectedAdminRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="enquiries" element={<AdminEnquiriesPage />} />
                <Route path="services" element={<AdminServicesPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="pricing" element={<AdminPricingPage />} />
                <Route
                  path="testimonials"
                  element={<AdminTestimonialsPage />}
                />
                <Route path="media" element={<AdminMediaPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </SettingsProvider>
  );
}

