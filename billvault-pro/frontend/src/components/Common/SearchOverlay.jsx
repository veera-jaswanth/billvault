import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDevice } from '../../contexts/DeviceContext';
import { useNotifications } from '../../contexts/NotificationContext';
import api from '../../utils/api';
import './SearchOverlay.css';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const { deviceId } = useDevice();
  const { showError } = useNotifications();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev =>
            prev < results.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && results[selectedIndex]) {
            handleResultClick(results[selectedIndex]);
          }
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose]);

  useEffect(() => {
    const searchBills = async () => {
      if (!query.trim() || !deviceId) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const response = await api.get('/bills/search', {
          params: { deviceId, query: query.trim() }
        });
        setResults(response.data);
        setSelectedIndex(-1);
      } catch (error) {
        console.error('Search error:', error);
        showError('Search failed');
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchBills, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, deviceId, showError]);

  const handleResultClick = (result) => {
    // Navigate to bill details or perform action
    console.log('Selected result:', result);
    onClose();
    setQuery('');
    setResults([]);
  };

  const highlightMatch = (text, query) => {
    if (!query.trim()) return text;

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="highlight">{part}</mark>
      ) : (
        part
      )
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Food & Dining': '🍽️',
      'Transportation': '🚗',
      'Shopping': '🛍️',
      'Entertainment': '🎬',
      'Bills & Utilities': '💡',
      'Healthcare': '🏥',
      'Education': '📚',
      'Travel': '✈️',
      'Other': '📄'
    };
    return icons[category] || '📄';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="search-overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Search Container */}
          <motion.div
            className="search-overlay-container"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {/* Search Input */}
            <div className="search-input-container">
              <motion.div
                className="search-input-wrapper"
                initial={{ scaleX: 0.8 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
              >
                <div className="search-icon">🔍</div>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search bills, merchants, categories..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="search-input"
                />
                {query && (
                  <button
                    className="clear-button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </motion.div>
            </div>

            {/* Search Results */}
            <AnimatePresence>
              {(query.trim() || loading) && (
                <motion.div
                  className="search-results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  {loading ? (
                    <div className="search-loading">
                      <div className="loading-spinner"></div>
                      <span>Searching...</span>
                    </div>
                  ) : results.length > 0 ? (
                    <>
                      <div className="results-header">
                        <span className="results-count">
                          {results.length} result{results.length !== 1 ? 's' : ''} found
                        </span>
                      </div>
                      <div className="results-list">
                        {results.map((result, index) => (
                          <motion.div
                            key={result.id}
                            className={`result-item ${index === selectedIndex ? 'selected' : ''}`}
                            onClick={() => handleResultClick(result)}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.3 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="result-icon">
                              {getCategoryIcon(result.category)}
                            </div>
                            <div className="result-content">
                              <div className="result-title">
                                {highlightMatch(result.merchant, query)}
                              </div>
                              <div className="result-meta">
                                <span className="result-category">{result.category}</span>
                                <span className="result-date">{formatDate(result.date)}</span>
                              </div>
                            </div>
                            <div className="result-amount">
                              {formatCurrency(result.amount)}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </>
                  ) : query.trim() ? (
                    <div className="no-results">
                      <div className="no-results-icon">🔍</div>
                      <h3>No results found</h3>
                      <p>Try adjusting your search terms</p>
                    </div>
                  ) : null}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search Tips */}
            {!query.trim() && !loading && (
              <motion.div
                className="search-tips"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h4>Search Tips</h4>
                <div className="tips-grid">
                  <div className="tip-item">
                    <span className="tip-icon">🏪</span>
                    <span>Merchant names</span>
                  </div>
                  <div className="tip-item">
                    <span className="tip-icon">📂</span>
                    <span>Categories</span>
                  </div>
                  <div className="tip-item">
                    <span className="tip-icon">💰</span>
                    <span>Amount ranges</span>
                  </div>
                  <div className="tip-item">
                    <span className="tip-icon">📅</span>
                    <span>Dates</span>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;