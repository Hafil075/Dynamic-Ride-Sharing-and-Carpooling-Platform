import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import RegisterWizard from './pages/RegisterWizard/RegisterWizard';
import Dashboard from './pages/Dashboard';
import FindRide from './pages/FindRide';
import OfferRide from './pages/OfferRide';
import Profile from './pages/Profile';
import DriverDetails from './pages/DriverDetails';
import DriverDashboard from './pages/dashboards/DriverDashboard';
import PassengerDashboard from './pages/dashboards/PassengerDashboard';
import AdminDashboard from './pages/AdminDashboard';

import ProtectedRoute from './components/auth/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';

import ChangePassword from './pages/ChangePassword';

// Wrapper to redirect to specific dashboard based on role
const RoleBasedDashboard = () => {
  const { user } = useAuth(); // User should have role and approval status

  if (!user) return <div>Loading...</div>;

  // if (user.firstLogin || user.isFirstLogin) return <Navigate to="/change-password" replace />;

  if (user.role === 'ADMIN') return <AdminDashboard />;
  if (user.role === 'DRIVER') return <DriverDashboard />;
  if (user.role === 'PASSENGER') return <PassengerDashboard />;

  return <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-background font-sans text-main flex flex-col">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterWizard />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/dashboard" element={<RoleBasedDashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/find-ride" element={<FindRide />} />
              <Route path="/offer-ride" element={<OfferRide />} />

              {/* Driver Specific */}
              <Route path="/driver-details" element={
                <ProtectedRoute allowedRoles={['DRIVER']}>
                  <DriverDetails />
                </ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
