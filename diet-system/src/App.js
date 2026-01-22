import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Login from './pages/auth/Login';

// Import Dashboard Pages
import Overview from './pages/app/Overview';
import Schools from './pages/app/Schools';
import Feedback from './pages/app/Feedback';
import HeatmapPage from './pages/app/HeatmapPage';
import ContentRepo from './pages/app/ContentRepo';
import TrainingGen from './pages/app/TrainingGen';
import ReviewPanel from './pages/app/ReviewPanel';
import Distribution from './pages/app/Distribution';
import Analytics from './pages/app/Analytics';
import ContentHub from './pages/app/ContentHub';
import Profile from './pages/app/Profile';
import Reports from './pages/app/Reports';

import './App.css';

// Clear any existing authentication on app load (for development)
// Remove this line in production
localStorage.removeItem('isAuthenticated');

// Protected Layout Component (with sidebar & header)
const ProtectedLayout = () => {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-wrapper">
          <Outlet /> {/* This renders the child routes */}
        </div>
      </div>
    </>
  );
};

// Public Route wrapper
const PublicRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  // If already authenticated, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  // Force initial state to show login
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Clear any old authentication state on app start
    // This ensures login page is shown first
    const isAuth = localStorage.getItem('isAuthenticated');
    if (isAuth !== 'true') {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userEmail');
    }
    setInitialized(true);
  }, []);

  if (!initialized) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  return (
    <Router>
      <div className="app">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10b981',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
        
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Public Routes - No authentication required */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          {/* Protected Routes - Authentication required */}
          <Route element={
            <ProtectedRoute>
              <ProtectedLayout />
            </ProtectedRoute>
          }>
            <Route path="/dashboard" element={<Overview />} />
            <Route path="/schools" element={<Schools />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/heatmap" element={<HeatmapPage />} />
            <Route path="/content" element={<ContentRepo />} />
            <Route path="/training" element={<TrainingGen />} />
            <Route path="/review" element={<ReviewPanel />} />
            <Route path="/distribution" element={<Distribution />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/content-hub" element={<ContentHub />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
          
          {/* Catch all route - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
