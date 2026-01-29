import React from 'react';
import './LocationModal.css';

const LocationModal = ({ location, onBillUploaded, onNoPurchase }) => {
  return (
    <div className="modal-overlay location-modal-overlay">
      <div className="modal-content location-modal">
        <div className="modal-header">
          <div className="modal-icon">📍</div>
          <h2>Purchase Location Detected</h2>
        </div>

        <div className="modal-body">
          <p className="location-name">You are in {location.name}</p>
          <p className="location-message">
            You've entered a purchase location. Please upload your bill to keep track of your
            purchases and return deadlines.
          </p>
        </div>

        <div className="modal-buttons">
          <button className="btn-primary btn-upload" onClick={onBillUploaded}>
            I'll Upload a Bill
          </button>
          <button className="btn-secondary btn-no-purchase" onClick={onNoPurchase}>
            No Purchase Made
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
