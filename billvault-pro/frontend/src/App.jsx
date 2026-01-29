import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DeviceProvider } from './contexts/DeviceContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import HeroPage from './pages/HeroPage';
import WelcomeScreen from './components/Onboarding/WelcomeScreen';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import MapPage from './pages/MapPage';
import SettingsPage from './pages/SettingsPage';
import './App.css';

function App() {
  const hasSeenWelcome = localStorage.getItem('billvault_welcomed');
  const hasSeenHero = localStorage.getItem('billvault_hero_seen');

  return (
    <BrowserRouter>
      <DeviceProvider>
        <ThemeProvider>
          <NotificationProvider>
            <div className="app-container">
              <Routes>
                {!hasSeenHero && (
                  <Route path="/" element={<HeroPage />} />
                )}
                {!hasSeenWelcome && hasSeenHero && (
                  <Route path="/welcome" element={<WelcomeScreen />} />
                )}
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </div>
          </NotificationProvider>
        </ThemeProvider>
      </DeviceProvider>
    </BrowserRouter>
  );
}

export default App;