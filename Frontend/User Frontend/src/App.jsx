/**
 * Main App Component
 * Routes configuration and authentication setup
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Pages
import LoginPage from './pages/user/LoginPage';
import LandingPage from './pages/public/LandingPage';
import UserDashboard from './pages/user/UserDashboard';
import CIBILDetailsPage from './pages/user/CIBILDetailsPage';
import MyServicesPage from './pages/user/MyServicesPage';
import ComplaintsPage from './pages/user/ComplaintsPage';
import ProfilePage from './pages/user/ProfilePage';
import RecommendationsPage from './pages/user/RecommendationsPage';
import MarketplacePage from './pages/user/MarketplacePage';
import MarketplaceCategoryPage from './pages/user/MarketplaceCategoryPage';
import MarketplaceBankListPage from './pages/user/MarketplaceBankListPage';
import NotificationsPage from './pages/user/NotificationsPage';

/**
 * Protected Route Wrapper
 * Ensures only authenticated users with correct role can access routes
 */
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="mb-4">
            <div className="inline-block animate-spin">
              <div className="h-12 w-12 border-4 border-indigo-600 border-opacity-25 rounded-full border-t-indigo-600"></div>
            </div>
          </div>
          <p className="text-slate-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

/**
 * App Routes Component
 * Handles routing with AuthProvider context
 */
function AppRoutes({ isLoggedIn, onAuthSuccess }) {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <ProtectedRoute requiredRole="USER">
              <UserDashboard />
            </ProtectedRoute>
          ) : (
            <LandingPage />
          )
        }
      />
      <Route path="/login" element={<LoginPage onAuthSuccess={onAuthSuccess} />} />

      {/* User Routes */}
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

      {/* Bank Routes - TODO */}
      {/* Admin Routes - TODO */}

      {/* Catch-all - redirect to landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/**
 * App Component
 * Main application with routing
 */
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <AppRoutes isLoggedIn={isLoggedIn} onAuthSuccess={() => setIsLoggedIn(true)} />
      </AuthProvider>
    </Router>
  );
}

export default App;
