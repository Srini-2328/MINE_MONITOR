import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import TotalTrucks from './pages/TotalTrucks';
import LoadingTrucks from './pages/LoadingTrucks';
import RestingTrucks from './pages/RestingTrucks';
import TravellingTrucks from './pages/TravellingTrucks';
import TruckDetails from './pages/TruckDetails';
import MapPage from './pages/MapPage';
import Alerts from './pages/Alerts';
import Analytics from './pages/Analytics';
import Health from './pages/Health';
import Reports from './pages/Reports';

import PhoneAuth from "./components/PhoneAuth";
import Layout from "./components/Layout";


// Protected Route
const ProtectedRoute = ({ children }) => {

  const isAuthenticated = localStorage.getItem('supervisorName');

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};


function App() {

  return (

    <Router>

      <Routes>

        {/* Login */}
        <Route 
          path="/" 
          element={<LoginPage />} 
        />


        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Total Trucks */}
        <Route
          path="/total"
          element={
            <ProtectedRoute>
              <Layout>
                <TotalTrucks />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Loading Trucks */}
        <Route
          path="/loading"
          element={
            <ProtectedRoute>
              <Layout>
                <LoadingTrucks />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Resting Trucks */}
        <Route
          path="/resting"
          element={
            <ProtectedRoute>
              <Layout>
                <RestingTrucks />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Travelling Trucks */}
        <Route
          path="/travelling"
          element={
            <ProtectedRoute>
              <Layout>
                <TravellingTrucks />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Truck Details */}
        <Route
          path="/truck/:truckId"
          element={
            <ProtectedRoute>
              <Layout>
                <TruckDetails />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Map */}
        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <Layout>
                <MapPage />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Alerts */}
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <Layout>
                <Alerts />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Analytics */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Health */}
        <Route
          path="/health"
          element={
            <ProtectedRoute>
              <Layout>
                <Health />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Layout>
                <Reports />
              </Layout>
            </ProtectedRoute>
          }
        />


        {/* Phone Authentication */}
        <Route
          path="/phone-auth"
          element={<PhoneAuth />}
        />


        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </Router>

  );
}


export default App;