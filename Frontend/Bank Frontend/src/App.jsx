import { Navigate, Route, Routes } from 'react-router-dom'
import BankDashboard from './pages/bank/BankDashboard'
import Customers from './pages/bank/Customers'
import CustomerInsights from './pages/bank/CustomerInsights'
import Complaints from './pages/bank/Complaints'
import AnalyticsGrowth from './pages/bank/AnalyticsGrowth'
import Applications from './pages/bank/Applications'
import Services from './pages/bank/Services'
import AddService from './pages/bank/AddService'
import CategoryServicesView from './pages/bank/CategoryServicesView'
import ServiceDetailPage from './pages/bank/ServiceDetailPage'
import Unauthorized from './pages/Unauthorized'
import ProtectedRoute from './routes/ProtectedRoute'
import AppWithSessionManagement from './components/common/AppWithSessionManagement'

// Auth Pages
import BankLogin from './pages/auth/BankLogin'
import BankRegistration from './pages/auth/BankRegistration'
import VerifyEmail from './pages/auth/VerifyEmail'
import ForgotPassword from './pages/auth/ForgotPassword'
import AccountSuspended from './pages/auth/AccountSuspended'

function App() {
  return (
    <AppWithSessionManagement>
      <Routes>
      {/* Public Auth Routes */}
      <Route path="/auth/login" element={<BankLogin />} />
      <Route path="/auth/register" element={<BankRegistration />} />
      <Route path="/auth/verify-email" element={<VerifyEmail />} />
      <Route path="/auth/forgot-password" element={<ForgotPassword />} />
      <Route path="/auth/account-suspended" element={<AccountSuspended />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Navigate to="/dashboard" replace />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK', 'SUPPORT']}>
            <BankDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <Services />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services/new"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <AddService />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services/:category"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <CategoryServicesView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services/:category/:serviceId"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <ServiceDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <Customers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bank/customer-insights"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <CustomerInsights />
          </ProtectedRoute>
        }
      />
      <Route
        path="/complaints"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK', 'SUPPORT']}>
            <Complaints />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics/growth"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK']}>
            <AnalyticsGrowth />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <ProtectedRoute allowedRoles={['ADMIN', 'BANK', 'SUPPORT']}>
            <Applications />
          </ProtectedRoute>
        }
      />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Catch all - redirect to login if not authenticated */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </AppWithSessionManagement>
  )
}

export default App
