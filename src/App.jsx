import React from 'react';

const Button = ({ type = 'primary', children, onClick }) => {
  const buttonStyles = {
    primary: {
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease-in-out',
      ':hover': {
        backgroundColor: '#1d4ed8'
      }
    },
    secondary: {
      backgroundColor: '#60a5fa',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease-in-out',
      ':hover': {
        backgroundColor: '#3b82f6'
      }
    }
  };

  return (
    <button 
      style={buttonStyles[type]}
      onClick={onClick}
      onMouseEnter={(e) => {
        if (type === 'primary') {
          e.target.style.backgroundColor = '#1d4ed8';
        } else if (type === 'secondary') {
          e.target.style.backgroundColor = '#3b82f6';
        }
      }}
      onMouseLeave={(e) => {
        if (type === 'primary') {
          e.target.style.backgroundColor = '#2563eb';
        } else if (type === 'secondary') {
          e.target.style.backgroundColor = '#60a5fa';
        }
      }}
    >
      {children}
    </button>
  );
};

// Component Alert ที่รับ Props type เพื่อแสดงลักษณะที่แตกต่างกัน
const Alert = ({ type = 'error', children }) => {
  // กำหนด Icons สำหรับแต่ละ type
  const icons = {
    error: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 6v4M10 14h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    warning: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0L18.682 15.5c.673 1.167-.178 2.624-1.515 2.624H2.833c-1.337 0-2.188-1.457-1.515-2.624L8.485 2.495z" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 9v2M10 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    info: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 10v4M10 6h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    success: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  };

  const alertStyles = {
    error: {
      backgroundColor: '#fecaca',
      color: '#dc2626',
      border: '1px solid #fca5a5',
      padding: '12px 16px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      margin: '8px 0'
    },
    warning: {
      backgroundColor: '#fed7aa',
      color: '#ea580c',
      border: '1px solid #fdba74',
      padding: '12px 16px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      margin: '8px 0'
    },
    info: {
      backgroundColor: '#fef3c7',
      color: '#d97706',
      border: '1px solid #fde68a',
      padding: '12px 16px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      margin: '8px 0'
    },
    success: {
      backgroundColor: '#d1fae5',
      color: '#059669',
      border: '1px solid #a7f3d0',
      padding: '12px 16px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      margin: '8px 0'
    }
  };

  return (
    <div style={alertStyles[type]}>
      <div style={{ flexShrink: 0 }}>
        {icons[type]}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};


const App = () => {
  return (
    <div style={{ 
      padding: '40px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    }}>
      <h1 style={{ marginBottom: '32px', color: '#1e293b', fontSize: '28px', fontWeight: '600' }}>
        React Components Demo
      </h1>
      
      {/* Render ตัว Button 2 แบบ */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '16px', color: '#334155', fontSize: '20px', fontWeight: '500' }}>
          Buttons
        </h2>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#64748b' }}>Primary</p>
            <Button type="primary">Primary Button</Button>
          </div>
          <div>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#64748b' }}>Secondary</p>
            <Button type="secondary">Secondary Button</Button>
          </div>
        </div>
      </div>

      {/* Render ตัว Alert 4 แบบ */}
      <div>
        <h2 style={{ marginBottom: '16px', color: '#334155', fontSize: '20px', fontWeight: '500' }}>
          Alert Component
        </h2>
        <div style={{ maxWidth: '400px' }}>
          <Alert type="error">This is error alert box</Alert>
          <Alert type="warning">This is warning alert box</Alert>
          <Alert type="info">This is info alert box</Alert>
          <Alert type="success">This is success alert box</Alert>
        </div>
      </div>
    </div>
  );
};

export default App;
