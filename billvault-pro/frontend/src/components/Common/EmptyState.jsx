import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import './EmptyState.css';

// Import Lottie animations (you'll need to add these JSON files to your assets)
import emptyBoxAnimation from '../../assets/animations/empty-box.json';
import noDataAnimation from '../../assets/animations/no-data.json';
import searchNotFoundAnimation from '../../assets/animations/search-not-found.json';
import successAnimation from '../../assets/animations/success.json';

const EmptyState = ({
  type = 'default',
  title,
  description,
  action,
  animationSize = 'medium',
  className = ''
}) => {
  const getAnimationData = () => {
    switch (type) {
      case 'no-data':
        return noDataAnimation;
      case 'search':
        return searchNotFoundAnimation;
      case 'success':
        return successAnimation;
      default:
        return emptyBoxAnimation;
    }
  };

  const getSizeClasses = () => {
    switch (animationSize) {
      case 'small':
        return 'w-24 h-24';
      case 'large':
        return 'w-48 h-48';
      case 'medium':
      default:
        return 'w-32 h-32';
    }
  };

  const getDefaultContent = () => {
    switch (type) {
      case 'no-data':
        return {
          title: 'No Data Available',
          description: 'There\'s no information to display at the moment.'
        };
      case 'search':
        return {
          title: 'No Results Found',
          description: 'Try adjusting your search terms or filters.'
        };
      case 'success':
        return {
          title: 'All Done!',
          description: 'Everything is completed successfully.'
        };
      default:
        return {
          title: 'Nothing Here Yet',
          description: 'Start by adding some content to get things going.'
        };
    }
  };

  const content = getDefaultContent();
  const displayTitle = title || content.title;
  const displayDescription = description || content.description;

  return (
    <motion.div
      className={`empty-state ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <motion.div
        className="empty-state-animation"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <Lottie
          animationData={getAnimationData()}
          loop={type === 'success' ? false : true}
          className={getSizeClasses()}
          style={{
            filter: 'drop-shadow(0 4px 20px rgba(102, 126, 234, 0.3))'
          }}
        />
      </motion.div>

      <motion.div
        className="empty-state-content"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h3 className="empty-state-title">{displayTitle}</h3>
        <p className="empty-state-description">{displayDescription}</p>

        {action && (
          <motion.div
            className="empty-state-action"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            {action}
          </motion.div>
        )}
      </motion.div>

      {/* Floating particles for premium effect */}
      <div className="floating-particles">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            initial={{
              x: Math.random() * 200 - 100,
              y: Math.random() * 200 - 100,
              scale: 0,
              opacity: 0
            }}
            animate={{
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
              scale: [0, 1, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 3
            }}
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default EmptyState;