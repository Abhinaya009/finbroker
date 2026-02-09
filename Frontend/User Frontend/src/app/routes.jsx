import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

const LandingPage = lazy(() => import('../features/landing/LandingPage'));
const LoginPage = lazy(() => import('../features/auth/pages/Login'));
const RegisterPage = lazy(() => import('../features/auth/pages/Register'));
const OTPVerifyPage = lazy(() => import('../features/auth/pages/OTPVerify'));
const UserDashboard = lazy(() => import('../features/dashboard/pages/UserDashboard'));
const CIBILDetailsPage = lazy(() => import('../features/dashboard/pages/CIBILDetailsPage'));
const MyServicesPage = lazy(() => import('../features/dashboard/pages/MyServicesPage'));
const ComplaintsPage = lazy(() => import('../features/dashboard/pages/ComplaintsPage'));
const ProfilePage = lazy(() => import('../features/dashboard/pages/ProfilePage'));
const RecommendationsPage = lazy(() => import('../features/dashboard/pages/RecommendationsPage'));
const MarketplacePage = lazy(() => import('../features/dashboard/pages/MarketplacePage'));
const MarketplaceCategoryPage = lazy(() => import('../features/dashboard/pages/MarketplaceCategoryPage'));
const MarketplaceBankListPage = lazy(() => import('../features/dashboard/pages/MarketplaceBankListPage'));
const NotificationsPage = lazy(() => import('../features/dashboard/pages/NotificationsPage'));
const CompareServicesPage = lazy(() => import('../features/dashboard/pages/CompareServicesPage'));

const Loader = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-[#043730] text-white flex items-center justify-center font-black text-xl fb-rise">
        FB
      </div>
      <p className="text-slate-600 font-semibold mt-4">Loading...</p>
      <style>{`
        @keyframes fb-rise {
          0% { transform: translateY(12px); opacity: 0.5; }
          50% { transform: translateY(-6px); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0.6; }
        }
        .fb-rise { animation: fb-rise 1.2s ease-in-out infinite; }
      `}</style>
    </div>
  </div>
);

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default function AppRoutes() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <Suspense fallback={<Loader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              user ? (
                <ProtectedRoute requiredRole="USER">
                  <UserDashboard />
                </ProtectedRoute>
              ) : (
                <LandingPage />
              )
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login/otp" element={<OTPVerifyPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole="USER">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cibil-details"
            element={
              <ProtectedRoute requiredRole="USER">
                <CIBILDetailsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/services"
            element={
              <ProtectedRoute requiredRole="USER">
                <MyServicesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/complaints"
            element={
              <ProtectedRoute requiredRole="USER">
                <ComplaintsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute requiredRole="USER">
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute requiredRole="USER">
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommendations"
            element={
              <ProtectedRoute requiredRole="USER">
                <RecommendationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/marketplace"
            element={
              <ProtectedRoute requiredRole="USER">
                <MarketplacePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/compare-services"
            element={
              <ProtectedRoute requiredRole="USER">
                <CompareServicesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/marketplace/:categoryId"
            element={
              <ProtectedRoute requiredRole="USER">
                <MarketplaceCategoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/marketplace/:categoryId/:cardTypeId"
            element={
              <ProtectedRoute requiredRole="USER">
                <MarketplaceBankListPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
