import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import Navbar from '../components/Common/Navbar';
import PremiumLoader from '../components/Common/PremiumLoader';
import { useDevice } from '../contexts/DeviceContext';
import { useNotifications } from '../contexts/NotificationContext';
import api from '../utils/api';
import './AnalyticsPage.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AnalyticsPage = () => {
  const { deviceId } = useDevice();
  const { showError } = useNotifications();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('amount');

  useEffect(() => {
    if (deviceId) {
      fetchAnalytics();
    }
  }, [deviceId, timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await api.get('/analytics', {
        params: { deviceId, timeRange }
      });
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      showError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <Navbar />
        <main className="main-content">
          <PremiumLoader
            variant="spinner"
            size="large"
            text="Analyzing your spending patterns..."
          />
        </main>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="analytics-page">
        <Navbar />
        <main className="main-content">
          <div className="empty-state">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="empty-icon"
            >
              📊
            </motion.div>
            <h2>No Analytics Yet</h2>
            <p>Upload some bills to see your spending insights</p>
          </div>
        </main>
      </div>
    );
  }

  // Chart configurations
  const spendingTrendConfig = {
    data: {
      labels: analytics.spendingTrend.labels,
      datasets: [{
        label: 'Spending Amount',
        data: analytics.spendingTrend.data,
        borderColor: 'rgba(102, 126, 234, 1)',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#667eea',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: '#667eea',
        pointHoverBorderColor: '#ffffff',
        pointHoverBorderWidth: 3,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(22, 33, 62, 0.9)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: false,
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)',
            callback: (value) => `₹${value.toLocaleString()}`
          }
        }
      },
      animation: {
        duration: 2000,
        easing: 'easeInOutQuart'
      }
    }
  };

  const categoryBreakdownConfig = {
    data: {
      labels: analytics.categoryBreakdown.labels,
      datasets: [{
        data: analytics.categoryBreakdown.data,
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(118, 75, 162, 0.8)',
          'rgba(240, 147, 251, 0.8)',
          'rgba(255, 165, 2, 0.8)',
          'rgba(46, 213, 115, 0.8)',
          'rgba(255, 71, 87, 0.8)',
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(118, 75, 162, 1)',
          'rgba(240, 147, 251, 1)',
          'rgba(255, 165, 2, 1)',
          'rgba(46, 213, 115, 1)',
          'rgba(255, 71, 87, 1)',
        ],
        borderWidth: 2,
        hoverBorderWidth: 4,
        hoverBorderColor: '#ffffff',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: 'rgba(255, 255, 255, 0.8)',
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle',
          }
        },
        tooltip: {
          backgroundColor: 'rgba(22, 33, 62, 0.9)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            label: (context) => {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ₹${context.parsed.toLocaleString()} (${percentage}%)`;
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 2000,
        easing: 'easeInOutQuart'
      }
    }
  };

  const topMerchantsConfig = {
    data: {
      labels: analytics.topMerchants.labels,
      datasets: [{
        label: 'Amount Spent',
        data: analytics.topMerchants.data,
        backgroundColor: 'rgba(102, 126, 234, 0.8)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false,
        hoverBackgroundColor: 'rgba(102, 126, 234, 1)',
        hoverBorderColor: '#ffffff',
        hoverBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(22, 33, 62, 0.9)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            label: (context) => `₹${context.parsed.x.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)',
            callback: (value) => `₹${value.toLocaleString()}`
          }
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      },
      animation: {
        duration: 2000,
        easing: 'easeInOutQuart',
        delay: (context) => context.dataIndex * 200
      }
    }
  };

  return (
    <div className="analytics-page">
      <Navbar />

      <main className="main-content">
        {/* Header Section */}
        <motion.div
          className="analytics-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Analytics Dashboard</h1>
          <p className="page-subtitle">Deep insights into your spending patterns</p>

          {/* Time Range Selector */}
          <div className="time-range-selector">
            {['week', 'month', 'quarter', 'year'].map((range) => (
              <motion.button
                key={range}
                className={`time-range-btn ${timeRange === range ? 'active' : ''}`}
                onClick={() => setTimeRange(range)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          className="stats-overview"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="stat-card glass-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <div className="stat-value">₹{analytics.totalSpent.toLocaleString()}</div>
              <div className="stat-label">Total Spent</div>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon">📄</div>
            <div className="stat-content">
              <div className="stat-value">{analytics.totalBills}</div>
              <div className="stat-label">Bills Tracked</div>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-value">₹{analytics.averageBill.toLocaleString()}</div>
              <div className="stat-label">Average Bill</div>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value">{analytics.savingsPercentage}%</div>
              <div className="stat-label">Potential Savings</div>
            </div>
          </div>
        </motion.div>

        {/* Charts Grid */}
        <div className="charts-grid">
          {/* Spending Trend */}
          <motion.div
            className="chart-card glass-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="chart-header">
              <h3>Spending Trend</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">📥 Export</button>
              </div>
            </div>
            <div className="chart-container">
              <Line {...spendingTrendConfig} />
            </div>
          </motion.div>

          {/* Category Breakdown */}
          <motion.div
            className="chart-card glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="chart-header">
              <h3>Category Breakdown</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">📊 Toggle</button>
              </div>
            </div>
            <div className="chart-container">
              <Doughnut {...categoryBreakdownConfig} />
            </div>
          </motion.div>

          {/* Top Merchants */}
          <motion.div
            className="chart-card glass-card full-width"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="chart-header">
              <h3>Top Merchants</h3>
              <div className="chart-actions">
                <button className="chart-action-btn">🏪 View All</button>
              </div>
            </div>
            <div className="chart-container">
              <Bar {...topMerchantsConfig} />
            </div>
          </motion.div>
        </div>

        {/* Insights Section */}
        <motion.div
          className="insights-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3>Smart Insights</h3>
          <div className="insights-grid">
            {analytics.insights.map((insight, index) => (
              <motion.div
                key={index}
                className="insight-card glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="insight-icon">{insight.icon}</div>
                <div className="insight-content">
                  <h4>{insight.title}</h4>
                  <p>{insight.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AnalyticsPage;