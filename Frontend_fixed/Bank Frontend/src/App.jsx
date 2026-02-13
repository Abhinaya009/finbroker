import { Navigate, Route, Routes } from 'react-router-dom'
import BankDashboard from './pages/bank/BankDashboard'
import Customers from './pages/bank/Customers'
import AnalyticsGrowth from './pages/bank/AnalyticsGrowth'
import Applications from './pages/bank/Applications'
import Services from './pages/bank/Services'
import AddService from './pages/bank/AddService'
import BankSettings from './pages/bank/BankSettings'
import Complaints from './pages/bank/Complaints'
import Unauthorized from './pages/Unauthorized'
import ProtectedRoute from './routes/ProtectedRoute'

// Auth Pages
import BankLogin from './pages/auth/BankLogin'
import BankRegistration from './pages/auth/BankRegistration'

function App() {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/auth/login" element={<BankLogin />} />
      <Route path="/auth/register" element={<BankRegistration />} />

      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute><Navigate to="/dashboard" replace /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><BankDashboard /></ProtectedRoute>} />
      <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
      <Route path="/services/new" element={<ProtectedRoute><AddService /></ProtectedRoute>} />
      <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><BankSettings /></ProtectedRoute>} />
      <Route path="/analytics/growth" element={<ProtectedRoute><AnalyticsGrowth /></ProtectedRoute>} />
      <Route path="/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />
      <Route path="/complaints" element={<ProtectedRoute><Complaints /></ProtectedRoute>} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  )
}

export default App
