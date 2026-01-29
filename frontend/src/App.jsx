import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { useLocationTracking } from './hooks/useLocationTracking';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import LocationPermissionRequest from './components/LocationPermissionRequest';
import LocationModal from './components/LocationModal';
import BillUpload from './components/BillUpload';
import DigitalBillUpload from './components/DigitalBillUpload';
import BillDashboard from './components/BillDashboard';
import './App.css';

const App = () => {
  const { isAuthenticated, loading } = useAuth();
  const [authView, setAuthView] = useState('login');
  const [currentView, setCurrentView] = useState('dashboard');
  const {
    location,
    permissionGranted,
    currentShoppingLocation,
    requestPermission,
  } = useLocationTracking();
  const [showLocationPermission, setShowLocationPermission] = useState(!permissionGranted);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [dismissedLocations, setDismissedLocations] = useState(new Set());
  const [billUploaded, setBillUploaded] = useState(false);

  // Show location permission on first load
  useEffect(() => {
    if (!permissionGranted && !localStorage.getItem('location_permission_requested')) {
      setShowLocationPermission(true);
    }
  }, [permissionGranted]);

  // Handle location modal when entering shopping location
  useEffect(() => {
    if (
      currentShoppingLocation &&
      !dismissedLocations.has(currentShoppingLocation.name) &&
      isAuthenticated
    ) {
      setShowLocationModal(true);
      setBillUploaded(false);
    }
  }, [currentShoppingLocation, dismissedLocations, isAuthenticated]);

  const handlePermissionGranted = () => {
    localStorage.setItem('location_permission_requested', 'true');
    requestPermission();
    setShowLocationPermission(false);
  };

  const handlePermissionDecline = () => {
    localStorage.setItem('location_permission_requested', 'true');
    setShowLocationPermission(false);
  };

  const handleBillUploaded = () => {
    setBillUploaded(true);
    setShowLocationModal(false);
    if (currentShoppingLocation) {
      setDismissedLocations(new Set([...dismissedLocations, currentShoppingLocation.name]));
      setTimeout(() => {
        setDismissedLocations(new Set());
      }, 5 * 60 * 1000); // Reset after 5 minutes
    }
  };

  const handleNoPurchase = () => {
    setShowLocationModal(false);
    if (currentShoppingLocation) {
      setDismissedLocations(new Set([...dismissedLocations, currentShoppingLocation.name]));
      setTimeout(() => {
        setDismissedLocations(new Set());
      }, 2 * 60 * 1000); // Reset after 2 minutes
    }
  };

  const handleBillSuccess = () => {
    setCurrentView('dashboard');
    handleBillUploaded();
  };

  // Show location permission if not granted
  if (showLocationPermission && isAuthenticated) {
    return (
      <>
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />
        <LocationPermissionRequest
          onPermissionGranted={handlePermissionGranted}
          onDecline={handlePermissionDecline}
        />
      </>
    );
  }

  // Show location modal when entering shopping location
  if (showLocationModal && currentShoppingLocation && isAuthenticated) {
    return (
      <>
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />
        <LocationModal
          location={currentShoppingLocation}
          onBillUploaded={handleBillUploaded}
          onNoPurchase={handleNoPurchase}
        />
      </>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading BillVault...</p>
      </div>
    );
  }

  // Authentication pages
  if (!isAuthenticated) {
    return (
      <div className="app">
        {authView === 'login' ? (
          <Login onSuccess={() => setAuthView('dashboard')} />
        ) : (
          <Signup onSuccess={() => setAuthView('dashboard')} />
        )}
        {authView === 'login' && (
          <div className="auth-switch">
            <p>Don't have an account?</p>
            <button onClick={() => setAuthView('signup')}>Sign Up</button>
          </div>
        )}
        {authView === 'signup' && (
          <div className="auth-switch">
            <p>Already have an account?</p>
            <button onClick={() => setAuthView('login')}>Login</button>
          </div>
        )}
      </div>
    );
  }

  // Authenticated app
  return (
    <div className="app">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {currentView === 'dashboard' && <BillDashboard />}
        {currentView === 'upload' && (
          <BillUpload location={location} onSuccess={handleBillSuccess} />
        )}
        {currentView === 'digital' && (
          <DigitalBillUpload location={location} onSuccess={handleBillSuccess} />
        )}
      </main>
    </div>
  );
};

export default App;
