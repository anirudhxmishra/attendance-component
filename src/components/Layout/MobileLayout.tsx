// src/components/Layout/MobileLayout.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface MobileLayoutProps {
  children: React.ReactNode;
  showBack?: boolean;
  backTo?: string;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children, showBack = false, backTo }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) navigate(backTo);
    else navigate(-1);
  };

  return (
    <div className="mobile-wrapper">
      <header className="app-header">

        {/* Back button — minimal chevron */}
        {showBack && (
          <button className="header-back-btn" onClick={handleBack}>
            <i className="bi bi-chevron-left"></i>
          </button>
        )}

        {/* Centred: logo image + tagline */}
        <div className="header-center">
          <img
            src="/logo-silver.webp"
            alt="Silver Pumps"
            className="header-logo"
          />
          <span className="header-tagline">Process Wise Attendance</span>
        </div>

      </header>

      <main className="screen-content">
        {children}
      </main>
    </div>
  );
};

export default MobileLayout;