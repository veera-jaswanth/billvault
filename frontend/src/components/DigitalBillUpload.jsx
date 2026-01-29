import React, { useState } from 'react';
import { extractBillData, formatDate } from '../utils/billUtils';
import api from '../utils/api';
import './DigitalBillUpload.css';

const DigitalBillUpload = ({ location, onSuccess }) => {
  const [billText, setBillText] = useState('');
  const [source, setSource] = useState('SMS');
  const [extractedData, setExtractedData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleExtract = () => {
    setError('');
    if (!billText.trim()) {
      setError('Please enter bill text');
      return;
    }

    const data = extractBillData(billText);
    if (!data.merchantName) {
      setError('Could not extract merchant name. Please check the format and try again.');
      return;
    }

    setExtractedData(data);
    setEditData(data);
    setEditMode(true);
  };

  const handleEditChange = (field, value) => {
    setEditData({
      ...editData,
      [field]: value,
    });
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const returnDeadline = editData.returnDays
        ? new Date(Date.now() + editData.returnDays * 24 * 60 * 60 * 1000)
        : null;

      const billData = {
        billImageBase64: null,
        merchantName: editData.merchantName,
        amount: editData.amount || null,
        orderId: editData.orderId || null,
        latitude: location?.latitude || null,
        longitude: location?.longitude || null,
        source,
        purchaseDate: new Date(),
        returnDeadline,
        billText: billText.trim(),
      };

      await api.post('/bills/upload', billData);

      setSuccess('Digital bill uploaded successfully!');
      setBillText('');
      setExtractedData(null);
      setEditData(null);
      setEditMode(false);

      setTimeout(() => {
        onSuccess();
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="digital-upload-container">
      <div className="upload-card">
        <h2>Upload Digital Bill</h2>
        <p className="upload-subtitle">Paste SMS, WhatsApp, or Email bill content</p>

        {!editMode ? (
          <div>
            <div className="form-group">
              <label htmlFor="source">Bill Source</label>
              <select
                id="source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              >
                <option value="SMS">SMS</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Email">Email</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="billText">Bill Text</label>
              <textarea
                id="billText"
                placeholder="Paste your bill content here..."
                value={billText}
                onChange={(e) => setBillText(e.target.value)}
                rows={6}
              />
              <p className="text-hint">
                The system will try to extract merchant name, amount, order ID, and return deadline
              </p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              className="btn-primary"
              onClick={handleExtract}
              disabled={!billText.trim()}
            >
              Extract Data
            </button>
          </div>
        ) : (
          <div className="extracted-data">
            <h3>Extracted Information</h3>
            <p className="edit-hint">Review and edit if needed</p>

            <div className="form-group">
              <label htmlFor="editMerchant">Merchant Name *</label>
              <input
                id="editMerchant"
                type="text"
                value={editData.merchantName}
                onChange={(e) => handleEditChange('merchantName', e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="editAmount">Amount</label>
              <input
                id="editAmount"
                type="text"
                value={editData.amount}
                onChange={(e) => handleEditChange('amount', e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="editOrderId">Order ID</label>
              <input
                id="editOrderId"
                type="text"
                value={editData.orderId}
                onChange={(e) => handleEditChange('orderId', e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="editReturnDays">Return Days</label>
              <input
                id="editReturnDays"
                type="number"
                value={editData.returnDays || ''}
                onChange={(e) => handleEditChange('returnDays', e.target.value ? parseInt(e.target.value) : null)}
                disabled={loading}
              />
            </div>

            {location && (
              <div className="location-info">
                <p>
                  <strong>Location:</strong> {location.latitude?.toFixed(4)}, {location.longitude?.toFixed(4)}
                </p>
              </div>
            )}

            {success && <div className="success-message">{success}</div>}

            <div className="button-group">
              <button
                className="btn-primary"
                onClick={handleSubmit}
                disabled={loading || !editData.merchantName}
              >
                {loading ? 'Uploading...' : 'Upload Bill'}
              </button>
              <button
                className="btn-secondary"
                onClick={() => {
                  setEditMode(false);
                  setExtractedData(null);
                  setEditData(null);
                }}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalBillUpload;
