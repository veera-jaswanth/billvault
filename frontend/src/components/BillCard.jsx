import React from 'react';
import { formatDateTime, daysUntilDeadline, isDeadlinePassed, isDeadlineExpiring } from '../utils/billUtils';
import './BillCard.css';

const BillCard = ({ bill, onDelete }) => {
  const deadlineDays = bill.returnDeadline ? daysUntilDeadline(bill.returnDeadline) : null;
  const isPassed = bill.returnDeadline && isDeadlinePassed(bill.returnDeadline);
  const isExpiring = bill.returnDeadline && isDeadlineExpiring(bill.returnDeadline);

  const getSourceColor = (source) => {
    const colors = {
      'Offline': '#3b82f6',
      'SMS': '#ec4899',
      'WhatsApp': '#10b981',
      'Email': '#f59e0b',
    };
    return colors[source] || '#6b7280';
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this bill?')) {
      onDelete(bill._id);
    }
  };

  return (
    <div className={`bill-card ${isPassed ? 'expired' : ''} ${isExpiring ? 'expiring' : ''}`}>
      {bill.billImageBase64 ? (
        <div className="bill-image">
          <img src={bill.billImageBase64} alt="Bill" />
        </div>
      ) : (
        <div className="bill-placeholder">
          {bill.source === 'Offline' ? '📸' : '📄'}
        </div>
      )}

      <div className="bill-content">
        <div className="bill-header">
          <h3 className="merchant-name">{bill.merchantName}</h3>
          <span
            className="source-badge"
            style={{ backgroundColor: getSourceColor(bill.source) }}
          >
            {bill.source}
          </span>
        </div>

        <div className="bill-details">
          <p className="bill-date">📅 {formatDateTime(bill.purchaseDate)}</p>

          {bill.amount && <p className="bill-amount">💰 ₹{bill.amount}</p>}

          {bill.orderId && (
            <p className="bill-order-id">
              📦 Order: <code>{bill.orderId}</code>
            </p>
          )}

          {bill.latitude && bill.longitude && (
            <p className="bill-location">
              📍 {bill.latitude.toFixed(4)}, {bill.longitude.toFixed(4)}
            </p>
          )}

          {bill.returnDeadline && (
            <div className="deadline-section">
              <p className="bill-deadline">
                📌 Return by: {formatDateTime(bill.returnDeadline)}
              </p>
              <div className={`deadline-status ${isPassed ? 'passed' : isExpiring ? 'expiring' : 'active'}`}>
                {isPassed ? (
                  <span>❌ Return deadline has passed</span>
                ) : isExpiring ? (
                  <span>⚠️ Deadline in {deadlineDays} days</span>
                ) : (
                  <span>✓ {deadlineDays} days remaining</span>
                )}
              </div>
            </div>
          )}
        </div>

        <button className="btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default BillCard;
