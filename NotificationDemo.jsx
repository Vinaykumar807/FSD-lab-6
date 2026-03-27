import { useState, useEffect } from 'react';
import NotificationService from '../notifications/NotificationService';
import '../styles/NotificationDemo.css';

function NotificationDemo() {
  const [permissionStatus, setPermissionStatus] = useState('default');
  const [isSupported, setIsSupported] = useState(false);
  const [notificationTitle, setNotificationTitle] = useState('Hello from React!');
  const [notificationBody, setNotificationBody] = useState('This is a test notification');

  useEffect(() => {
    // Check if Notification API is supported
    const supported = NotificationService.isSupported();
    setIsSupported(supported);

    if (supported) {
      setPermissionStatus(NotificationService.getPermissionStatus());
    }
  }, []);

  const handleRequestPermission = async () => {
    const permission = await NotificationService.requestPermission();
    setPermissionStatus(permission);
  };

  const handleSendNotification = () => {
    NotificationService.notify(notificationTitle, {
      body: notificationBody,
      tag: 'demo-notification',
      requireInteraction: false,
    });
  };

  const handleSendSuccess = () => {
    NotificationService.success('Operation completed successfully!', {
      body: 'Your action was completed without any errors.',
    });
  };

  const handleSendError = () => {
    NotificationService.error('An error occurred!', {
      body: 'Please check your input and try again.',
    });
  };

  const handleSendInfo = () => {
    NotificationService.info('Information', {
      body: 'This is an informational message.',
    });
  };

  const handleSendWarning = () => {
    NotificationService.warning('Warning!', {
      body: 'Please be careful with your next action.',
    });
  };

  const handleSendPersistent = () => {
    NotificationService.notify('Important Message', {
      body: 'This notification requires your interaction.',
      requireInteraction: true,
      tag: 'persistent-notification',
    });
  };

  if (!isSupported) {
    return (
      <div className="notification-demo">
        <div className="alert alert-error">
          Notification API is not supported in your browser.
        </div>
      </div>
    );
  }

  return (
    <div className="notification-demo">
      <div className="notification-section">
        <h2>Browser Notifications Demo</h2>

        {/* Permission Status */}
        <div className="permission-status">
          <h3>Permission Status: <span className={`status-${permissionStatus}`}>{permissionStatus}</span></h3>
          {permissionStatus === 'default' && (
            <button className="btn btn-primary" onClick={handleRequestPermission}>
              Enable Notifications
            </button>
          )}
          {permissionStatus === 'denied' && (
            <div className="alert alert-warning">
              Notifications are blocked. Please enable them in your browser settings.
            </div>
          )}
        </div>

        {/* Custom Notification Input */}
        {permissionStatus === 'granted' && (
          <div className="custom-notification">
            <h3>Send Custom Notification</h3>
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                id="title"
                type="text"
                value={notificationTitle}
                onChange={(e) => setNotificationTitle(e.target.value)}
                className="input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="body">Message:</label>
              <textarea
                id="body"
                value={notificationBody}
                onChange={(e) => setNotificationBody(e.target.value)}
                className="input textarea"
                rows="3"
              />
            </div>
            <button className="btn btn-primary" onClick={handleSendNotification}>
              Send Notification
            </button>
          </div>
        )}

        {/* Pre-defined Notification Types */}
        {permissionStatus === 'granted' && (
          <div className="notification-types">
            <h3>Notification Types</h3>
            <div className="button-grid">
              <button className="btn btn-success" onClick={handleSendSuccess}>
                Send Success
              </button>
              <button className="btn btn-error" onClick={handleSendError}>
                Send Error
              </button>
              <button className="btn btn-info" onClick={handleSendInfo}>
                Send Info
              </button>
              <button className="btn btn-warning" onClick={handleSendWarning}>
                Send Warning
              </button>
              <button className="btn btn-primary" onClick={handleSendPersistent}>
                Send Persistent
              </button>
            </div>
          </div>
        )}

        {/* Information */}
        <div className="info-section">
          <h3>About Notifications</h3>
          <ul>
            <li>Requires user permission to display</li>
            <li>Displays outside the browser window</li>
            <li>Can persist even when the page is not active</li>
            <li>Users can interact with notifications (click, close)</li>
            <li>Perfect for alerts, reminders, and important updates</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default NotificationDemo;
