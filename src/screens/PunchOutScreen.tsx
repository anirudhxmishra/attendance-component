// src/screens/PunchOutScreen.tsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/Layout/MobileLayout';

const PunchOutScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const processName: string = location.state?.processName || 'Process';
  const [punched, setPunched] = useState(false);

  const handlePunchOut = () => {
    setPunched(true);
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    // Back goes to Schedule Detail (L)
    <MobileLayout showBack backTo="/schedule-detail">
      <div className="screen-inner d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <div className="page-title-block text-center w-100">
          <h5 className="page-title">{processName}</h5>
          <p className="page-subtitle">Attendance Punch Out</p>
        </div>

        {!punched ? (
          <>
            <div className="punchout-icon-wrap mb-4">
              <i className="bi bi-box-arrow-right"></i>
            </div>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.9rem' }}>
              Tap the button below to record your punch out time
            </p>
            <button
              className="btn d-flex align-items-center justify-content-center gap-2 w-100 fw-semibold"
              style={{
                background: '#f8d7da',
                color: '#721c24',
                border: '2px solid #e8909a',
                borderRadius: '12px',
                padding: '14px 20px',
                fontSize: '1rem',
                letterSpacing: '0.01em',
                boxShadow: '0 2px 8px rgba(232,144,154,0.25)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(232,144,154,0.35)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 2px 8px rgba(232,144,154,0.25)';
              }}
              onMouseDown={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(1px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 1px 4px rgba(232,144,154,0.2)';
              }}
              onMouseUp={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(232,144,154,0.35)';
              }}
              onClick={handlePunchOut}
            >
              <i className="bi bi-box-arrow-right" style={{ fontSize: '1.15rem' }}></i>
              Punch Out
            </button>
          </>
        ) : (
          <div className="success-block text-center">
            <div className="success-icon mb-3">
              <i className="bi bi-check-circle-fill"></i>
            </div>
            <h6>Punch Out Recorded!</h6>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Redirecting to home...</p>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default PunchOutScreen;