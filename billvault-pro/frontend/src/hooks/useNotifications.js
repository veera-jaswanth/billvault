import { useNotifications as useNotificationContext } from '../contexts/NotificationContext';

export const useNotifications = () => {
  return useNotificationContext();
};