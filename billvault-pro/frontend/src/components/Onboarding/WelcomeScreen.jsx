import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OnboardingCarousel from './OnboardingCarousel';
import QuickSetup from './QuickSetup';
import './WelcomeScreen.css';

const WelcomeScreen = () => {
  const [showSetup, setShowSetup] = useState(false);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    setShowSetup(true);
  };

  const handleSetupComplete = () => {
    localStorage.setItem('billvault_welcomed', 'true');
    navigate('/dashboard');
  };

  const handleSkip = () => {
    localStorage.setItem('billvault_welcomed', 'true');
    navigate('/dashboard');
  };

  if (showSetup) {
    return <QuickSetup onComplete={handleSetupComplete} onSkip={handleSkip} />;
  }

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-header">
          <h1 className="welcome-title">
            Welcome to <span className="brand">BillVault Pro</span>
          </h1>
          <p className="welcome-subtitle">
            Track every bill, never miss a return deadline
          </p>
        </div>

        <OnboardingCarousel />

        <div className="welcome-actions">
          <button className="btn-primary" onClick={handleGetStarted}>
            Get Started
          </button>
          <button className="btn-secondary" onClick={handleSkip}>
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;