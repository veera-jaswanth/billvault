import Navbar from '../components/Common/Navbar';
import './SettingsPage.css';

const SettingsPage = () => {
  return (
    <div className="settings-page">
      <Navbar />

      <main className="main-content">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Customize your BillVault Pro experience</p>

        <div className="settings-content">
          <div className="settings-section">
            <h3>Profile</h3>
            <div className="setting-item">
              <label>Display Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>
          </div>

          <div className="settings-section">
            <h3>Preferences</h3>
            <div className="setting-item">
              <label>Currency</label>
              <select>
                <option>₹ INR</option>
                <option>$ USD</option>
                <option>€ EUR</option>
                <option>£ GBP</option>
              </select>
            </div>

            <div className="setting-item">
              <label>Theme</label>
              <select>
                <option>Auto</option>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
          </div>

          <div className="settings-section">
            <h3>Data</h3>
            <button className="btn-secondary">Export All Data</button>
            <button className="btn-danger">Clear All Data</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;