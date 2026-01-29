import { useState } from 'react';
import { useDevice } from '../../contexts/DeviceContext';
import { processImageForOCR, mockOCRProcessing } from '../../utils/ocrUtils';
import { extractBillFromText, getCategoryFromMerchant } from '../../utils/billUtils';
import api from '../../utils/api';
import './BillUpload.css';

const BillUpload = ({ onClose, onSuccess }) => {
  const { deviceId } = useDevice();
  const [uploadMode, setUploadMode] = useState('camera'); // 'camera', 'file', 'text'
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [ocrResult, setOcrResult] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [manualData, setManualData] = useState({
    merchantName: '',
    amount: '',
    orderId: '',
    category: 'Other'
  });

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const processedImage = await processImageForOCR(file);
      setPreview(processedImage);
      await processOCR(processedImage);
    }
  };

  const processOCR = async (imageBase64) => {
    setIsProcessing(true);
    setConfidence(0);

    // Simulate confidence animation
    const confidenceInterval = setInterval(() => {
      setConfidence(prev => {
        if (prev >= 85) {
          clearInterval(confidenceInterval);
          return 85;
        }
        return prev + Math.random() * 5;
      });
    }, 100);

    try {
      const result = await mockOCRProcessing(imageBase64);
      setOcrResult(result);
      setManualData({
        merchantName: result.merchantName,
        amount: result.amount.toString(),
        orderId: result.orderId || '',
        category: getCategoryFromMerchant(result.merchantName)
      });
      setConfidence(result.confidence);
    } catch (error) {
      console.error('OCR processing failed:', error);
      setConfidence(0);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTextExtract = () => {
    const extracted = extractBillFromText(textInput);
    if (extracted.merchantName || extracted.amount) {
      setManualData({
        merchantName: extracted.merchantName || '',
        amount: extracted.amount ? extracted.amount.toString() : '',
        orderId: extracted.orderId || '',
        category: extracted.merchantName ? getCategoryFromMerchant(extracted.merchantName) : 'Other'
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const billData = {
      merchantName: manualData.merchantName,
      amount: parseFloat(manualData.amount),
      orderId: manualData.orderId,
      category: manualData.category,
      source: uploadMode === 'text' ? 'SMS' : 'Offline',
      billImageBase64: preview
    };

    try {
      await api.post('/bills/upload', billData);
      onSuccess();
    } catch (error) {
      console.error('Error uploading bill:', error);
      alert('Failed to upload bill. Please try again.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content bill-upload-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Upload Bill</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="upload-modes">
          <button
            className={`mode-btn ${uploadMode === 'camera' ? 'active' : ''}`}
            onClick={() => setUploadMode('camera')}
          >
            📸 Camera
          </button>
          <button
            className={`mode-btn ${uploadMode === 'file' ? 'active' : ''}`}
            onClick={() => setUploadMode('file')}
          >
            📁 File
          </button>
          <button
            className={`mode-btn ${uploadMode === 'text' ? 'active' : ''}`}
            onClick={() => setUploadMode('text')}
          >
            💬 Text
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {uploadMode === 'camera' || uploadMode === 'file' ? (
            <div className="file-upload-section">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                id="bill-file"
                style={{ display: 'none' }}
              />
              <label htmlFor="bill-file" className="file-upload-label">
                {preview ? (
                  <img src={preview} alt="Bill preview" className="bill-preview" />
                ) : (
                  <div className="upload-placeholder">
                    <div className="upload-icon">📄</div>
                    <div>Click to upload bill image</div>
                  </div>
                )}
              </label>

              {isProcessing && (
                <div className="processing-indicator">
                  <div className="loading-spinner"></div>
                  <div>Processing... {Math.round(confidence)}% confidence</div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-upload-section">
              <textarea
                className="text-input"
                placeholder="Paste SMS/WhatsApp message or email content here..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={6}
              />
              <button type="button" className="extract-btn" onClick={handleTextExtract}>
                🔍 Extract Details
              </button>
            </div>
          )}

          <div className="bill-form">
            <div className="form-row">
              <div className="form-group">
                <label>Merchant Name</label>
                <input
                  type="text"
                  value={manualData.merchantName}
                  onChange={(e) => setManualData({...manualData, merchantName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={manualData.amount}
                  onChange={(e) => setManualData({...manualData, amount: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Order ID (Optional)</label>
                <input
                  type="text"
                  value={manualData.orderId}
                  onChange={(e) => setManualData({...manualData, orderId: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={manualData.category}
                  onChange={(e) => setManualData({...manualData, category: e.target.value})}
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Fashion & Clothing">Fashion & Clothing</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Home & Garden">Home & Garden</option>
                  <option value="Health & Beauty">Health & Beauty</option>
                  <option value="Sports & Fitness">Sports & Fitness</option>
                  <option value="Books & Media">Books & Media</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Groceries">Groceries</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={!manualData.merchantName || !manualData.amount}>
              Save Bill
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BillUpload;