import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import TotalTrucks from './pages/TotalTrucks';
import LoadingTrucks from './pages/LoadingTrucks';
import RestingTrucks from './pages/RestingTrucks';
import TravellingTrucks from './pages/TravellingTrucks';

// Protected Route wrapper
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
        {/* Login Page */}
        <Route path="/" element={<LoginPage />} />
        
        {/* Dashboard - Protected */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Total Trucks - Protected */}
        <Route 
          path="/total" 
          element={
            <ProtectedRoute>
              <TotalTrucks />
            </ProtectedRoute>
          } 
        />
        
        {/* Loading Trucks - Protected */}
        <Route 
          path="/loading" 
          element={
            <ProtectedRoute>
              <LoadingTrucks />
            </ProtectedRoute>
          } 
        />
        
        {/* Resting Trucks - Protected */}
        <Route 
          path="/resting" 
          element={
            <ProtectedRoute>
              <RestingTrucks />
            </ProtectedRoute>
          } 
        />
        
        {/* Travelling Trucks - Protected */}
        <Route 
          path="/travelling" 
          element={
            <ProtectedRoute>
              <TravellingTrucks />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all - Redirect to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
