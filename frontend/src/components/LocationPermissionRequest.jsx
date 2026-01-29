import React from 'react';
import './Auth.css';

const LocationPermissionRequest = ({ onPermissionGranted, onDecline }) => {
  return (
    <div className="auth-container">
      <div className="auth-card location-permission">
        <div className="permission-icon">📍</div>
        <h2>Location Permission Required</h2>
        <p className="subtitle">
          BillVault uses your location to detect when you enter shopping areas and remind you to
          upload bills
        </p>

        <ul className="permission-features">
          <li>✓ Get bill reminders when you shop</li>
          <li>✓ Auto-attach location to bills</li>
          <li>✓ Find bills from specific locations</li>
          <li>✓ All data stays on your device</li>
        </ul>

        <div className="permission-buttons">
          <button className="btn-primary" onClick={onPermissionGranted}>
            Allow Location Access
          </button>
          <button className="btn-secondary" onClick={onDecline}>
            Continue Without Location
          </button>
        </div>

        <p className="permission-note">
          You can change this in your browser settings anytime
        </p>
      </div>
    </div>
  );
};

export default LocationPermissionRequest;
