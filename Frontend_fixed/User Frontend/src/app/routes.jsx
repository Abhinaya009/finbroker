import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { getKycStatus } from '../services/api';
import { ShieldX, LogOut } from 'lucide-react';

const LandingPage = lazy(() => import('../features/landing/LandingPage'));
const LoginPage = lazy(() => import('../features/auth/pages/Login'));
const RegisterPage = lazy(() => import('../features/auth/pages/Register'));
const UserDashboard = lazy(() => import('../features/dashboard/pages/UserDashboard'));
const CIBILDetailsPage = lazy(() => import('../features/dashboard/pages/CIBILDetailsPage'));
const MyServicesPage = lazy(() => import('../features/dashboard/pages/MyServicesPage'));
const ProfilePage = lazy(() => import('../features/dashboard/pages/ProfilePage'));
const RecommendationsPage = lazy(() => import('../features/dashboard/pages/RecommendationsPage'));
const MarketplacePage = lazy(() => import('../features/dashboard/pages/MarketplacePage'));
const MarketplaceCategoryPage = lazy(() => import('../features/dashboard/pages/MarketplaceCategoryPage'));
const MarketplaceBankListPage = lazy(() => import('../features/dashboard/pages/MarketplaceBankListPage'));
const CompareServicesPage = lazy(() => import('../features/dashboard/pages/CompareServicesPage'));
const ComplaintsPage = lazy(() => import('../features/dashboard/pages/ComplaintsPage'));

const Loader = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-[#043730] text-white flex items-center justify-center font-black text-xl fb-rise">FB</div>
      <p className="text-slate-600 font-semibold mt-4">Loading...</p>
      <style>{`
        @keyframes fb-rise { 0% { transform: translateY(12px); opacity: 0.5; } 50% { transform: translateY(-6px); opacity: 1; } 100% { transform: translateY(12px); opacity: 0.6; } }
        .fb-rise { animation: fb-rise 1.2s ease-in-out infinite; }
      `}</style>
    </div>
  </div>
);

const KycRejectedScreen = ({ onLogout }) => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-red-200 p-8 text-center">
      <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <ShieldX size={32} className="text-red-600" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mb-3">Account Suspended</h1>
      <p className="text-slate-600 mb-2">Your KYC verification has been <span className="font-bold text-red-600">rejected</span>.</p>
      <p className="text-slate-500 text-sm mb-8">You cannot access any services on this platform.</p>
      <button onClick={onLogout}
        className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition">
        <LogOut size={18} /> Sign Out
      </button>
    </div>
  </div>
);

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading, logout } = useAuth();
  const [kycStatus, setKycStatus] = useState(null);
  const [kycLoading, setKycLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getKycStatus()
        .then((data) => setKycStatus(data?.status || null))
        .catch(() => setKycStatus(null))
        .finally(() => setKycLoading(false));
    } else {
      setKycLoading(false);
    }
  }, [user]);

  if (loading || kycLoading) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/unauthorized" replace />;
  if (kycStatus === 'Rejected') {
    return <KycRejectedScreen onLogout={() => { logout(); window.location.href = '/login'; }} />;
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
          {/* Public routes */}
          <Route path="/" element={user ? <ProtectedRoute requiredRole="USER"><UserDashboard /></ProtectedRoute> : <LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Marketplace -- PUBLIC (anyone can browse) */}
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/marketplace/:categoryId" element={<MarketplaceCategoryPage />} />
          <Route path="/marketplace/:categoryId/:cardTypeId" element={<MarketplaceBankListPage />} />
          <Route path="/compare-services" element={<CompareServicesPage />} />

          {/* Protected routes (login required) */}
          <Route path="/dashboard" element={<ProtectedRoute requiredRole="USER"><UserDashboard /></ProtectedRoute>} />
          <Route path="/cibil-details" element={<ProtectedRoute requiredRole="USER"><CIBILDetailsPage /></ProtectedRoute>} />
          <Route path="/services" element={<ProtectedRoute requiredRole="USER"><MyServicesPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute requiredRole="USER"><ProfilePage /></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute requiredRole="USER"><RecommendationsPage /></ProtectedRoute>} />
          <Route path="/complaints" element={<ProtectedRoute requiredRole="USER"><ComplaintsPage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
