import { useState } from 'react';
import { useDevice } from '../../contexts/DeviceContext';
import './QuickSetup.css';

const QuickSetup = ({ onComplete, onSkip }) => {
  const { deviceId } = useDevice();
  const [displayName, setDisplayName] = useState('');
  const [currency, setCurrency] = useState('₹');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save preferences
    localStorage.setItem('billvault_display_name', displayName);
    localStorage.setItem('billvault_currency', currency);
    localStorage.setItem('billvault_setup_complete', 'true');

    onComplete();
  };

  return (
    <div className="quick-setup">
      <div className="setup-content">
        <h2 className="setup-title">Quick Setup</h2>
        <p className="setup-subtitle">
          Let's personalize your BillVault Pro experience
        </p>

        <form onSubmit={handleSubmit} className="setup-form">
          <div className="form-group">
            <label className="form-label">
              What should we call you? (Optional)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Preferred Currency</label>
            <select
              className="form-input"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="₹">₹ INR (Indian Rupee)</option>
              <option value="$">$ USD (US Dollar)</option>
              <option value="€">€ EUR (Euro)</option>
              <option value="£">£ GBP (British Pound)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
              />
              <span className="checkmark"></span>
              I agree to store data on this device
            </label>
          </div>

          <div className="setup-actions">
            <button type="submit" className="btn-primary">
              Start Tracking
            </button>
            <button type="button" className="btn-secondary" onClick={onSkip}>
              Skip for now
            </button>
          </div>
        </form>

        <div className="device-info">
          <p className="device-text">
            Your Device ID: <code>{deviceId}</code>
          </p>
          <p className="device-note">
            This unique ID helps us keep your bills private and secure
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuickSetup;