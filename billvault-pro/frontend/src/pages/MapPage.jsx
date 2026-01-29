import Navbar from '../components/Common/Navbar';
import './MapPage.css';

const MapPage = () => {
  return (
    <div className="map-page">
      <Navbar />

      <main className="main-content">
        <h1 className="page-title">Location Map</h1>
        <p className="page-subtitle">Interactive map of your bill locations</p>

        <div className="map-placeholder">
          <div className="map-icon">🗺️</div>
          <h3>Interactive Map Coming Soon</h3>
          <p>View all your bills on an interactive map with heatmaps and location tracking</p>
        </div>
      </main>
    </div>
  );
};

export default MapPage;