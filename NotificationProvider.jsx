import { createContext, useContext, useCallback } from 'react';
import NotificationService from '../notifications/NotificationService';

/**
 * NotificationContext - Provides notification functionality to the app
 */
const NotificationContext = createContext();

/**
 * NotificationProvider - Context provider for notifications
 * Wrap your app with this component to enable notifications throughout
 */
export function NotificationProvider({ children }) {
  const notify = useCallback((title, options = {}) => {
    return NotificationService.notify(title, options);
  }, []);

  const success = useCallback((message, options = {}) => {
    return NotificationService.success(message, options);
  }, []);

  const error = useCallback((message, options = {}) => {
    return NotificationService.error(message, options);
  }, []);

  const info = useCallback((message, options = {}) => {
    return NotificationService.info(message, options);
  }, []);

  const warning = useCallback((message, options = {}) => {
    return NotificationService.warning(message, options);
  }, []);

  const requestPermission = useCallback(async () => {
    return await NotificationService.requestPermission();
  }, []);

  const getPermissionStatus = useCallback(() => {
    return NotificationService.getPermissionStatus();
  }, []);

  const isSupported = useCallback(() => {
    return NotificationService.isSupported();
  }, []);

  const value = {
    notify,
    success,
    error,
    info,
    warning,
    requestPermission,
    getPermissionStatus,
    isSupported,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

/**
 * useNotification - Hook to use notifications in any component
 * @returns {Object} Notification methods and utilities
 */
export function useNotification() {
  const context = useContext(NotificationContext);
  
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  
  return context;
}
