import { useState, useEffect } from 'react';
import { useDevice } from '../contexts/DeviceContext';
import { useAnalytics } from '../hooks/useAnalytics';
import Navbar from '../components/Common/Navbar';
import BillCard from '../components/Bills/BillCard';
import BillUpload from '../components/Bills/BillUpload';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import api from '../utils/api';
import './DashboardPage.css';

const DashboardPage = () => {
  const { deviceId } = useDevice();
  const { monthlySummary, loading } = useAnalytics();
  const [bills, setBills] = useState([]);
  const [loadingBills, setLoadingBills] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    if (deviceId) {
      fetchBills();
    }
  }, [deviceId]);

  const fetchBills = async () => {
    try {
      const response = await api.get('/bills', {
        params: { deviceId, limit: 20 }
      });
      setBills(response.data.bills);
    } catch (error) {
      console.error('Error fetching bills:', error);
    } finally {
      setLoadingBills(false);
    }
  };

  const handleBillUploaded = () => {
    setShowUpload(false);
    fetchBills();
  };

  if (loading || loadingBills) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="main-content">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Bills</h1>
            <p className="dashboard-subtitle">
              Track and manage all your purchase records
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => setShowUpload(true)}
          >
            📸 Upload Bill
          </button>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-value">
              ₹{monthlySummary?.totalSpent?.toFixed(2) || '0.00'}
            </div>
            <div className="stat-label">This Month</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{bills.length}</div>
            <div className="stat-label">Total Bills</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              ₹{monthlySummary?.averageBill?.toFixed(2) || '0.00'}
            </div>
            <div className="stat-label">Average Bill</div>
          </div>
        </div>

        {/* Bills Grid */}
        {bills.length > 0 ? (
          <div className="bills-grid">
            {bills.map((bill) => (
              <BillCard key={bill._id} bill={bill} onUpdate={fetchBills} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📄</div>
            <h3 className="empty-state-title">No bills yet!</h3>
            <p className="empty-state-text">
              Start by uploading your first bill to begin tracking your expenses.
            </p>
            <button
              className="btn-primary"
              onClick={() => setShowUpload(true)}
            >
              📸 Upload First Bill
            </button>
          </div>
        )}
      </main>

      {showUpload && (
        <BillUpload
          onClose={() => setShowUpload(false)}
          onSuccess={handleBillUploaded}
        />
      )}
    </div>
  );
};

export default DashboardPage;