import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import OnboardedBanks from './pages/OnboardedBanks';
import PlatformProducts from './pages/PlatformProducts';
import Management from './pages/Management';
import Applications from './pages/Applications';
import ComplaintDesk from './pages/ComplaintDesk';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Route - No Layout */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes - With Layout */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Navbar />
              <main className="min-h-screen bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
                  <Routes>
                    <Route path="/dashboard" element={<AdminDashboard />} />
                    <Route path="/onboarded-banks" element={<OnboardedBanks />} />
                    <Route path="/platform-products" element={<PlatformProducts />} />
                    <Route path="/management" element={<Management />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/complaint-desk" element={<ComplaintDesk />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </div>
              </main>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
