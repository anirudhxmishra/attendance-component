// src/screens/PunchScreen.tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/Layout/MobileLayout';
import PunchTable from '../components/PunchTable';

const PunchScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const processName: string = location.state?.processName || 'Assembly Line A';
  const scheduleId: string | undefined = location.state?.scheduleId;

  return (
    // I: back goes to Schedule Detail (L)
    <MobileLayout showBack backTo="/schedule-detail">
      <div className="screen-inner">
        <div className="page-title-block">
          <h5 className="page-title">{processName}</h5>
          <p className="page-subtitle">Attendance Punch In</p>
        </div>

        {/* I: Face Capture */}
        <div className="face-capture-box">
          <div className="face-ring">
            <i className="bi bi-person-bounding-box"></i>
          </div>
          <p className="face-label">Face Capture / Scan</p>
          <p className="face-hint">Position your face within the frame</p>
          <div className="face-scan-bar"></div>
        </div>

        {/* I: List of punched in employees */}
        <PunchTable />
      </div>
    </MobileLayout>
  );
};

export default PunchScreen;