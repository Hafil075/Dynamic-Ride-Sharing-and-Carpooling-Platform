
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FindRide from './pages/FindRide';
import OfferRide from './pages/OfferRide';
import Profile from './pages/Profile';
import DriverDetails from './pages/DriverDetails';
import DriverDashboard from './pages/dashboards/DriverDashboard';
import PassengerDashboard from './pages/dashboards/PassengerDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import OnboardingLayout from './pages/onboarding/OnboardingLayout';
import Step1PersonalDetails from './pages/onboarding/Step1PersonalDetails';
import Step2KycDetails from './pages/onboarding/Step2KycDetails';
import Step3VehicleDetails from './pages/onboarding/Step3VehicleDetails';
import OnboardingSuccess from './pages/onboarding/OnboardingSuccess';

import ProtectedRoute from './components/auth/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';

// Wrapper to redirect to specific dashboard based on role
const RoleBasedDashboard = () => {
  const { user } = useAuth();

  if (!user) return <div>Loading...</div>;

  console.log('RoleBasedDashboard: user role is', user.role, 'status is', user.status);

  if (user.role === 'ADMIN') return <AdminDashboard />;
  if (user.role === 'DRIVER') return <DriverDashboard />;
  return <PassengerDashboard />;
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-background font-sans text-main flex flex-col">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<RoleBasedDashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/find-ride" element={<FindRide />} />
              <Route path="/offer-ride" element={<OfferRide />} />

              {/* Onboarding Routes */}
              <Route path="/onboarding" element={<OnboardingLayout />}>
                <Route index element={<Navigate to="personal" replace />} />
                <Route path="personal" element={<Step1PersonalDetails />} />
                <Route path="kyc" element={<Step2KycDetails />} />
                <Route path="vehicle" element={<Step3VehicleDetails />} />
                <Route path="success" element={<OnboardingSuccess />} />
              </Route>
            </Route>

            {/* Driver Routes */}
            <Route path="/driver-details" element={
              <ProtectedRoute allowedRoles={['DRIVER']}>
                <DriverDetails />
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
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
