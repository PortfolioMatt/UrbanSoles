import { useApp } from '../context/AppContext';
import { Notification } from '../types';

export const useNotification = () => {
  const { dispatch } = useApp();

  const showNotification = (
    type: Notification['type'],
    message: string,
    duration?: number
  ) => {
    const notification: Notification = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      type,
      message,
      duration
    };

    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  };

  return {
    showSuccess: (message: string, duration?: number) => showNotification('success', message, duration),
    showError: (message: string, duration?: number) => showNotification('error', message, duration),
    showWarning: (message: string, duration?: number) => showNotification('warning', message, duration),
    showInfo: (message: string, duration?: number) => showNotification('info', message, duration),
  };
};