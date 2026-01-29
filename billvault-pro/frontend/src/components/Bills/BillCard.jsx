import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, getBillStatus, getBillStatusColor } from '../../utils/billUtils';
import './BillCard.css';

const BillCard = ({ bill, onUpdate }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const status = getBillStatus(bill.returnDeadline, bill.returned);
  const statusColor = getBillStatusColor(status);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20, scale: 0.9 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      rotateY: 5,
      rotateX: 5,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1
      }
    }
  };

  const flipVariants = {
    front: {
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: 'easeInOut'
      }
    },
    back: {
      rotateY: 180,
      transition: {
        duration: 0.6,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <motion.div
      className="bill-card-container"
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      <motion.div
        className={`bill-card ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
        variants={flipVariants}
        animate={isFlipped ? 'back' : 'front'}
        style={{
          transformStyle: 'preserve-3d',
          cursor: 'pointer'
        }}
      >
        <div className="bill-card-inner">
          {/* Front Side */}
          <div className="bill-card-front glass-card">
            <div className="bill-header">
              <motion.div
                className="bill-merchant"
                animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {bill.merchantName}
              </motion.div>
              <motion.div
                className="bill-status-indicator"
                style={{ backgroundColor: statusColor }}
                animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              ></motion.div>
            </div>

            <motion.div
              className="bill-amount"
              animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {formatCurrency(bill.amount)}
            </motion.div>

            <div className="bill-details">
              <motion.div
                className="bill-date"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                📅 {formatDate(bill.purchaseDate)}
              </motion.div>
              {bill.orderId && (
                <motion.div
                  className="bill-order"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  🆔 {bill.orderId}
                </motion.div>
              )}
              <motion.div
                className="bill-category"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                🏷️ {bill.category}
              </motion.div>
            </div>

            {bill.returnDeadline && !bill.returned && (
              <motion.div
                className="bill-return-info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="return-deadline">
                  Return by: {formatDate(bill.returnDeadline)}
                </div>
                <div className={`return-status ${status}`}>
                  {status === 'expired' ? '⏰ Expired' :
                   status === 'urgent' ? '⚠️ Urgent' :
                   status === 'warning' ? '🔔 Soon' : '✅ Valid'}
                </div>
              </motion.div>
            )}

          <div className="bill-actions">
            <button className="action-btn">👁️ View</button>
            <button className="action-btn">📤 Share</button>
            <button className="action-btn">🗑️ Delete</button>
          </div>
        </div>

        {/* Back Side */}
        <div className="bill-card-back">
          <div className="bill-back-header">
            <h4>Bill Details</h4>
            <button className="close-btn" onClick={handleFlip}>✕</button>
          </div>

          <div className="bill-back-content">
            <div className="detail-row">
              <span className="detail-label">Merchant:</span>
              <span className="detail-value">{bill.merchantName}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Amount:</span>
              <span className="detail-value">{formatCurrency(bill.amount)}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Date:</span>
              <span className="detail-value">{formatDate(bill.purchaseDate)}</span>
            </div>

            {bill.orderId && (
              <div className="detail-row">
                <span className="detail-label">Order ID:</span>
                <span className="detail-value">{bill.orderId}</span>
              </div>
            )}

            <div className="detail-row">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{bill.category}</span>
            </div>

            {bill.locationName && (
              <div className="detail-row">
                <span className="detail-label">Location:</span>
                <span className="detail-value">{bill.locationName}</span>
              </div>
            )}

            {bill.items && bill.items.length > 0 && (
              <div className="bill-items">
                <h5>Items:</h5>
                {bill.items.map((item, index) => (
                  <div key={index} className="item-row">
                    <span>{item.name}</span>
                    <span>{item.quantity}x {formatCurrency(item.price)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
  );
};

export default BillCard;