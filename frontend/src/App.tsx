import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './theme/ThemeProvider';
import { QueryProvider } from './providers/QueryProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AnalyticsWrapper } from './components/AnalyticsWrapper';
import { ScrollToTopOnNavigate } from './components/ScrollToTopOnNavigate';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Landing = lazy(() => import('./pages/Landing'));
const ServicesCatalog = lazy(() => import('./pages/ServicesCatalog'));
const LicensesPage = lazy(() => import('./pages/LicensesPage'));
const PermitsPage = lazy(() => import('./pages/PermitsPage'));
const RegistrationsPage = lazy(() => import('./pages/RegistrationsPage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const Applications = lazy(() => import('./pages/Applications'));
const ApplicationForm = lazy(() => import('./pages/ApplicationForm'));
const ApplicationTracking = lazy(() => import('./pages/ApplicationTracking'));
const Documents = lazy(() => import('./pages/Documents'));
const Profile = lazy(() => import('./pages/Profile'));
const Notifications = lazy(() => import('./pages/Notifications'));
const About = lazy(() => import('./pages/About'));
const Help = lazy(() => import('./pages/Help'));
const Contact = lazy(() => import('./pages/Contact'));
const PaymentPage = lazy(() => import('./pages/PaymentPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ManageApplications = lazy(() => import('./pages/admin/ManageApplications'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Accessibility = lazy(() => import('./pages/Accessibility'));
const GrievanceRedressal = lazy(() => import('./pages/GrievanceRedressal'));
const GovernmentChatbot = lazy(() => import('./components/Chatbot').then(module => ({ default: module.GovernmentChatbot })));

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <QueryProvider>
          <AuthProvider>
            <Router>
              <ScrollToTopOnNavigate />
              <AnalyticsWrapper>
                <Suspense fallback={
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '100vh',
                    fontSize: '1.5rem',
                    color: '#1E40AF'
                  }}>
                    Loading...
                  </div>
                }>
                  <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/services" element={<ServicesCatalog />} />
                  <Route path="/services/licenses" element={<LicensesPage />} />
                  <Route path="/services/permits" element={<PermitsPage />} />
                  <Route path="/services/registrations" element={<RegistrationsPage />} />
                  <Route path="/services/certificates" element={<CertificatesPage />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/applications"
                    element={
                      <ProtectedRoute>
                        <Applications />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/apply/:serviceId"
                    element={
                      <ProtectedRoute>
                        <ApplicationForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/applications/:id/track"
                    element={
                      <ProtectedRoute>
                        <ApplicationTracking />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/documents"
                    element={
                      <ProtectedRoute>
                        <Documents />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/notifications"
                    element={
                      <ProtectedRoute>
                        <Notifications />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/about" element={<About />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/accessibility" element={<Accessibility />} />
                  <Route path="/grievance-redressal" element={<GrievanceRedressal />} />
                  <Route
                    path="/payment"
                    element={
                      <ProtectedRoute>
                        <PaymentPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute allowedRoles={['admin', 'department_officer']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/applications"
                    element={
                      <ProtectedRoute allowedRoles={['admin', 'department_officer']}>
                        <ManageApplications />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/unauthorized" element={<Unauthorized />} />
                </Routes>
                </Suspense>
                <GovernmentChatbot />
              </AnalyticsWrapper>
            </Router>
          </AuthProvider>
        </QueryProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
