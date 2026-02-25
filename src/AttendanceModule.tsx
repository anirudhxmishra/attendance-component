// src/AttendanceModule.tsx
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/attendance.css';

const DesktopMessage: React.FC = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'sans-serif',
      background: '#f0f4f8',
      padding: '2rem',
      textAlign: 'center',
    }}
  >
    <i
      className="bi bi-info-circle"
      style={{ fontSize: '2.5rem', color: '#1a3a5c', marginBottom: '1rem' }}
    />
    <h2 style={{ color: '#1a3a5c', marginBottom: '0.5rem' }}>Mobile Only</h2>
    <p style={{ color: '#555', maxWidth: '400px' }}>
      This module is available only in mobile view. Please open it on a mobile device or
      resize your browser window to a mobile width.
    </p>
  </div>
);

interface AttendanceModuleProps {
  basename?: string;
}

const AttendanceModule: React.FC<AttendanceModuleProps> = ({ basename = '/' }) => {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isMobile) return <DesktopMessage />;

  return (
    <BrowserRouter basename={basename}>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default AttendanceModule;