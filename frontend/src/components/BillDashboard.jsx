import React, { useState, useEffect } from 'react';
import BillCard from './BillCard';
import api from '../utils/api';
import './BillDashboard.css';

const BillDashboard = () => {
  const [bills, setBills] = useState([]);
  const [expiringBills, setExpiringBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSource, setFilterSource] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBills = async (pageNum = 1, query = '', source = '') => {
    setLoading(true);
    setError('');

    try {
      let response;

      if (query) {
        response = await api.get('/bills/search', {
          params: { q: query },
        });
        setBills(response.data);
        setTotalPages(1);
      } else {
        response = await api.get('/bills', {
          params: {
            page: pageNum,
            limit: 10,
            source: source || undefined,
          },
        });
        setBills(response.data.bills);
        setTotalPages(response.data.pagination.pages);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch bills');
    } finally {
      setLoading(false);
    }
  };

  const fetchExpiringBills = async () => {
    try {
      const response = await api.get('/bills/expiring');
      setExpiringBills(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Failed to fetch expiring bills:', err);
    }
  };

  useEffect(() => {
    fetchBills(1, searchQuery, filterSource);
    fetchExpiringBills();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setPage(1);
    fetchBills(1, query, filterSource);
  };

  const handleFilterChange = (source) => {
    setFilterSource(source);
    setPage(1);
    fetchBills(1, searchQuery, source);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilterSource('');
    setPage(1);
    fetchBills(1, '', '');
  };

  const handleDelete = async (billId) => {
    try {
      await api.delete(`/bills/${billId}`);
      fetchBills(page, searchQuery, filterSource);
      fetchExpiringBills();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete bill');
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setPage(newPage);
      fetchBills(newPage, searchQuery, filterSource);
    }
  };

  return (
    <div className="dashboard-container">
      {expiringBills.length > 0 && (
        <div className="expiring-alert">
          <span className="alert-icon">⚠️</span>
          <div className="alert-content">
            <strong>{expiringBills.length} bill(s) expiring within 7 days</strong>
            <p>Review return deadlines to avoid missing them</p>
          </div>
        </div>
      )}

      <div className="dashboard-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by merchant name or order ID..."
            value={searchQuery}
            onChange={handleSearch}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${!filterSource ? 'active' : ''}`}
            onClick={() => handleFilterChange('')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filterSource === 'Offline' ? 'active' : ''}`}
            onClick={() => handleFilterChange('Offline')}
          >
            Offline
          </button>
          <button
            className={`filter-btn ${filterSource === 'SMS' ? 'active' : ''}`}
            onClick={() => handleFilterChange('SMS')}
          >
            SMS
          </button>
          <button
            className={`filter-btn ${filterSource === 'WhatsApp' ? 'active' : ''}`}
            onClick={() => handleFilterChange('WhatsApp')}
          >
            WhatsApp
          </button>
          <button
            className={`filter-btn ${filterSource === 'Email' ? 'active' : ''}`}
            onClick={() => handleFilterChange('Email')}
          >
            Email
          </button>
          {(searchQuery || filterSource) && (
            <button className="filter-btn clear" onClick={handleClearFilters}>
              Clear
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="bills-list">
        {loading ? (
          <div className="loading">Loading bills...</div>
        ) : bills.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No bills yet</h3>
            <p>Start by uploading your first bill</p>
          </div>
        ) : (
          <>
            <div className="bills-grid">
              {bills.map((bill) => (
                <BillCard key={bill._id} bill={bill} onDelete={handleDelete} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                >
                  ← Previous
                </button>
                <span className="page-info">
                  Page {page} of {totalPages}
                </span>
                <button
                  className="page-btn"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BillDashboard;
