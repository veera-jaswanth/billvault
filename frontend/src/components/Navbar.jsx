import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = ({ currentView, setCurrentView }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>BillVault</h2>
        </div>

        <ul className="navbar-menu">
          <li>
            <button
              className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
          </li>
          <li>
            <button
              className={`nav-btn ${currentView === 'upload' ? 'active' : ''}`}
              onClick={() => setCurrentView('upload')}
            >
              Upload Bill
            </button>
          </li>
          <li>
            <button
              className={`nav-btn ${currentView === 'digital' ? 'active' : ''}`}
              onClick={() => setCurrentView('digital')}
            >
              Digital Bill
            </button>
          </li>
        </ul>

        <div className="navbar-user">
          <span className="user-name">{user?.name}</span>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
