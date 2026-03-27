import { useNotification } from '../components/NotificationProvider';

/**
 * ExampleUsage - Shows how to use notifications in your own components
 * 
 * This component demonstrates various ways to use the notification system:
 * 1. Using the useNotification hook
 * 2. Different notification types
 * 3. Custom notifications with options
 * 4. Permission handling
 */

function ExampleUsage() {
  const {
    notify,
    success,
    error,
    info,
    warning,
    requestPermission,
    getPermissionStatus,
    isSupported,
  } = useNotification();

  // Example 1: Send a simple success notification
  const handleSimpleSuccess = () => {
    success('Task completed successfully!');
  };

  // Example 2: Send a notification with custom options
  const handleCustomNotification = () => {
    notify('Custom Notification', {
      body: 'This notification has a 10 second timeout',
      tag: 'custom-notification',
      autoCloseTime: 10000,
    });
  };

  // Example 3: Send error notification that requires interaction
  const handlePersistentError = () => {
    error('Critical Error!', {
      body: 'This error requires your attention and will not auto-close.',
      requireInteraction: true,
    });
  };

  // Example 4: Request permission and send notification
  const handleRequestAndNotify = async () => {
    const permission = await requestPermission();
    
    if (permission === 'granted') {
      success('Notifications are now enabled!');
    } else if (permission === 'denied') {
      error('Notifications were blocked. Please enable them in browser settings.');
    }
  };

  // Example 5: Simulate async operation with notifications
  const handleAsyncOperation = async () => {
    try {
      info('Operation starting...');
      
      // Simulate async work
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      success('Operation completed successfully!', {
        body: 'This was a simulated async operation.',
      });
    } catch (err) {
      error('Operation failed!', {
        body: err.message,
      });
    }
  };

  // Example 6: Notification system check
  const handleCheckSystem = () => {
    const supported = isSupported();
    const permission = getPermissionStatus();
    
    let message = '';
    if (!supported) {
      message = 'Notification API is not supported in your browser.';
      warning('Unsupported Browser');
    } else {
      message = `Notifications are ${permission === 'granted' ? 'enabled' : 'disabled'}`;
      info(`Notification Status: ${permission}`);
    }
    
    console.log(message);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Notification Usage Examples</h2>
      
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Basic Notifications</h3>
        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={handleSimpleSuccess}>
            Simple Success
          </button>
          <button style={styles.button} onClick={() => info('This is an info message')}>
            Info
          </button>
          <button style={styles.button} onClick={() => warning('This is a warning')}>
            Warning
          </button>
          <button style={styles.button} onClick={() => error('This is an error')}>
            Error
          </button>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Advanced Features</h3>
        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={handleCustomNotification}>
            Custom Options
          </button>
          <button style={styles.button} onClick={handlePersistentError}>
            Persistent Notification
          </button>
          <button style={styles.button} onClick={handleAsyncOperation}>
            Async Operation
          </button>
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Permissions</h3>
        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={handleRequestAndNotify}>
            Request Permission
          </button>
          <button style={styles.button} onClick={handleCheckSystem}>
            Check System Status
          </button>
        </div>
      </div>

      <div style={styles.codeSection}>
        <h3 style={styles.sectionTitle}>How to Use in Your Component</h3>
        <pre style={styles.code}>
{`import { useNotification } from '@/components/NotificationProvider';

function MyComponent() {
  const { success, error, info } = useNotification();

  const handleClick = async () => {
    try {
      // Do something
      await myAsyncFunction();
      success('Success!');
    } catch (err) {
      error('Failed!', { body: err.message });
    }
  };

  return <button onClick={handleClick}>Click Me</button>;
}`}
        </pre>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '30px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    fontSize: '28px',
    marginBottom: '30px',
    color: '#333',
    textAlign: 'center',
  },
  section: {
    marginBottom: '30px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '6px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '18px',
    marginTop: '0',
    marginBottom: '15px',
    color: '#555',
    borderBottom: '2px solid #667eea',
    paddingBottom: '10px',
  },
  buttonGroup: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '10px',
  },
  button: {
    padding: '12px 16px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#5568d3',
    },
  },
  codeSection: {
    backgroundColor: '#f0f0f0',
    padding: '20px',
    borderRadius: '6px',
    marginTop: '30px',
  },
  code: {
    backgroundColor: '#282c34',
    color: '#abb2bf',
    padding: '15px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '13px',
    lineHeight: '1.5',
    fontFamily: "'Courier New', monospace",
    margin: '0',
  },
};

export default ExampleUsage;
