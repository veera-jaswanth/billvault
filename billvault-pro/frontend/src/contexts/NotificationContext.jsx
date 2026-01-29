import React, { createContext, useContext, useState, useEffect } from 'react';
import { useDevice } from './DeviceContext';
import api from '../utils/api';
import toast, { Toaster } from 'react-hot-toast';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { deviceId } = useDevice();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (deviceId) {
      fetchNotifications();
    }
  }, [deviceId]);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications', {
        params: { deviceId }
      });
      setNotifications(response.data);
      setUnreadCount(response.data.filter(n => !n.read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.post(`/notifications/mark-read/${id}`);
      setNotifications(prev =>
        prev.map(n => n._id === id ? { ...n, read: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev]);
    if (!notification.read) {
      setUnreadCount(prev => prev + 1);
    }
  };

  // Premium Toast Functions
  const showSuccess = (message, options = {}) => {
    toast.success(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: 'linear-gradient(135deg, #2ed573 0%, #1e90ff 100%)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(46, 213, 115, 0.3)',
        fontWeight: '600',
      },
      icon: '✅',
      ...options
    });
  };

  const showError = (message, options = {}) => {
    toast.error(message, {
      duration: 5000,
      position: 'top-right',
      style: {
        background: 'linear-gradient(135deg, #ff4757 0%, #ff3838 100%)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(255, 71, 87, 0.3)',
        fontWeight: '600',
      },
      icon: '❌',
      ...options
    });
  };

  const showWarning = (message, options = {}) => {
    toast(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: 'linear-gradient(135deg, #ffa502 0%, #ff6348 100%)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(255, 165, 2, 0.3)',
        fontWeight: '600',
      },
      icon: '⚠️',
      ...options
    });
  };

  const showInfo = (message, options = {}) => {
    toast(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: 'linear-gradient(135deg, #3742fa 0%, #2f3542 100%)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(55, 66, 250, 0.3)',
        fontWeight: '600',
      },
      icon: 'ℹ️',
      ...options
    });
  };

  const showLoading = (message, options = {}) => {
    return toast.loading(message, {
      style: {
        background: 'rgba(22, 33, 62, 0.9)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        fontWeight: '600',
      },
      ...options
    });
  };

  const dismissToast = (toastId) => {
    toast.dismiss(toastId);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      fetchNotifications,
      markAsRead,
      addNotification,
      showSuccess,
      showError,
      showWarning,
      showInfo,
      showLoading,
      dismissToast
    }}>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '12px',
            backdropFilter: 'blur(20px)',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '600',
            maxWidth: '400px',
          },
        }}
        containerStyle={{
          top: 80, // Below navbar
        }}
      />
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);