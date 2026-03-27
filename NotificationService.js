/**
 * NotificationService - Handles all browser notification operations
 * Uses the Notification API to send desktop notifications
 */

class NotificationService {
  /**
   * Check if the browser supports the Notification API
   * @returns {boolean} True if supported
   */
  static isSupported() {
    return 'Notification' in window;
  }

  /**
   * Get the current notification permission status
   * @returns {string} 'default', 'granted', or 'denied'
   */
  static getPermissionStatus() {
    if (!this.isSupported()) {
      return 'unsupported';
    }
    return Notification.permission;
  }

  /**
   * Request permission from the user to send notifications
   * @returns {Promise<string>} The permission status after request
   */
  static async requestPermission() {
    if (!this.isSupported()) {
      console.warn('Notification API is not supported in this browser');
      return 'unsupported';
    }

    try {
      const permission = await Notification.requestPermission();
      return permission;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      throw error;
    }
  }

  /**
   * Send a notification
   * @param {string} title - The notification title
   * @param {Object} options - Notification options
   * @returns {Notification|null} The notification object or null if permission denied
   */
  static notify(title, options = {}) {
    if (!this.isSupported()) {
      console.warn('Notification API is not supported in this browser');
      return null;
    }

    if (Notification.permission !== 'granted') {
      console.warn('Notification permission not granted');
      return null;
    }

    const notification = new Notification(title, {
      icon: '/icons.svg',
      badge: '/icons.svg',
      tag: options.tag || 'notification',
      requireInteraction: false,
      ...options,
    });

    // Auto-close notification after specified time (default 5 seconds)
    const autoCloseTime = options.autoCloseTime || 5000;
    if (autoCloseTime > 0) {
      setTimeout(() => {
        notification.close();
      }, autoCloseTime);
    }

    return notification;
  }

  /**
   * Send a success notification
   * @param {string} message - The notification message
   * @param {Object} options - Additional options
   */
  static success(message, options = {}) {
    return this.notify(message, {
      tag: 'success',
      ...options,
    });
  }

  /**
   * Send an info notification
   * @param {string} message - The notification message
   * @param {Object} options - Additional options
   */
  static info(message, options = {}) {
    return this.notify(message, {
      tag: 'info',
      ...options,
    });
  }

  /**
   * Send an error notification
   * @param {string} message - The notification message
   * @param {Object} options - Additional options
   */
  static error(message, options = {}) {
    return this.notify(message, {
      tag: 'error',
      requireInteraction: true,
      ...options,
    });
  }

  /**
   * Send a warning notification
   * @param {string} message - The notification message
   * @param {Object} options - Additional options
   */
  static warning(message, options = {}) {
    return this.notify(message, {
      tag: 'warning',
      ...options,
    });
  }

  /**
   * Close a notification by tag
   * @param {string} tag - The notification tag to close
   */
  static closeByTag(tag) {
    // Note: There's no direct API to close notifications by tag,
    // but you can use the tag parameter when creating notifications
    // to replace older notifications
  }

  /**
   * Clear all notifications (using the Notification API)
   * Note: Direct API to close all notifications is not available,
   * so we return a message indicating manual clearing is needed
   */
  static clearAll() {
    console.log('Note: Notifications must be closed by user or by tagging duplicate notifications');
  }
}

export default NotificationService;
