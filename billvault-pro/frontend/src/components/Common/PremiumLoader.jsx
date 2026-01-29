import { motion } from 'framer-motion';
import './PremiumLoader.css';

const PremiumLoader = ({
  size = 'medium',
  variant = 'spinner',
  text = 'Loading...',
  showText = true
}) => {
  const sizeMap = {
    small: 24,
    medium: 48,
    large: 64
  };

  const loaderSize = sizeMap[size];

  if (variant === 'spinner') {
    return (
      <div className="premium-loader">
        <motion.div
          className="spinner-container"
          style={{ width: loaderSize, height: loaderSize }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          <div className="spinner-ring"></div>
          <motion.div
            className="spinner-dot"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          ></motion.div>
        </motion.div>
        {showText && (
          <motion.p
            className="loader-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div className="premium-loader">
        <div className="pulse-container">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="pulse-dot"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.2,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
        {showText && (
          <motion.p
            className="loader-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    );
  }

  if (variant === 'bars') {
    return (
      <div className="premium-loader">
        <div className="bars-container">
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="bar"
              animate={{
                height: ['20px', '60px', '20px']
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: index * 0.1,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
        {showText && (
          <motion.p
            className="loader-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    );
  }

  // Default skeleton loader
  return (
    <motion.div
      className="skeleton-loader"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="skeleton-shimmer"></div>
    </motion.div>
  );
};

export default PremiumLoader;