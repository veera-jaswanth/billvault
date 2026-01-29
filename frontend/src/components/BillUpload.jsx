import React, { useState, useRef } from 'react';
import { imageToBase64 } from '../utils/billUtils';
import api from '../utils/api';
import './BillUpload.css';

const BillUpload = ({ location, onSuccess }) => {
  const [merchantName, setMerchantName] = useState('');
  const [amount, setAmount] = useState('');
  const [returnDays, setReturnDays] = useState('');
  const [imageBase64, setImageBase64] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleImageSelect = async (file) => {
    if (!file) return;

    try {
      const base64 = await imageToBase64(file);
      setImageBase64(base64);
      setImagePreview(base64);
      setError('');
    } catch (err) {
      setError('Failed to process image');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleImageSelect(file);
  };

  const handleCameraCapture = (e) => {
    const file = e.target.files[0];
    handleImageSelect(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!merchantName.trim()) {
      setError('Merchant name is required');
      return;
    }

    setLoading(true);

    try {
      const returnDeadline = returnDays
        ? new Date(Date.now() + returnDays * 24 * 60 * 60 * 1000)
        : null;

      const billData = {
        billImageBase64: imageBase64,
        merchantName: merchantName.trim(),
        amount: amount || null,
        orderId: null,
        latitude: location?.latitude || null,
        longitude: location?.longitude || null,
        source: 'Offline',
        purchaseDate: new Date(),
        returnDeadline,
        billText: null,
      };

      await api.post('/bills/upload', billData);

      setSuccess('Bill uploaded successfully!');
      setMerchantName('');
      setAmount('');
      setReturnDays('');
      setImageBase64(null);
      setImagePreview(null);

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
    <div className="bill-upload-container">
      <div className="upload-card">
        <h2>Upload Bill Photo</h2>
        <p className="upload-subtitle">Capture or upload a bill image</p>

        <form onSubmit={handleSubmit}>
          <div className="image-upload-section">
            {imagePreview ? (
              <div className="image-preview-container">
                <img src={imagePreview} alt="Bill preview" className="bill-preview" />
                <button
                  type="button"
                  className="btn-change-image"
                  onClick={() => setImagePreview(null)}
                >
                  Change Image
                </button>
              </div>
            ) : (
              <div className="upload-buttons">
                <button
                  type="button"
                  className="btn-upload-action"
                  onClick={() => cameraInputRef.current?.click()}
                >
                  <span className="upload-icon">📷</span>
                  <span>Take Photo</span>
                </button>
                <button
                  type="button"
                  className="btn-upload-action"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span className="upload-icon">📁</span>
                  <span>Choose File</span>
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleCameraCapture}
              hidden
            />
          </div>

          <div className="form-group">
            <label htmlFor="merchantName">
              Merchant Name <span className="required">*</span>
            </label>
            <input
              id="merchantName"
              type="text"
              placeholder="e.g., Nike Store, Amazon"
              value={merchantName}
              onChange={(e) => setMerchantName(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="text"
              placeholder="e.g., 5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="returnDays">Return Period (days)</label>
            <input
              id="returnDays"
              type="number"
              placeholder="e.g., 30"
              min="0"
              value={returnDays}
              onChange={(e) => setReturnDays(e.target.value)}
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

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <button type="submit" disabled={loading || !merchantName} className="btn-primary">
            {loading ? 'Uploading...' : 'Upload Bill'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BillUpload;
